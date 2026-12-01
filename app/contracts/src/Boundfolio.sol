// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// Synthetic assets and prices for a local demonstration, not B20 production implementations.
contract MockAsset {
    string public name;
    string public symbol;
    uint8 public constant decimals = 18;
    uint256 public multiplier = 1e18;
    bool public paused;
    bool public immutable stock;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    mapping(address => bool) public blocked;

    constructor(string memory n, string memory s, bool isStock) {
        name = n;
        symbol = s;
        stock = isStock;
    }

    function mint(address to, uint256 amount) external {
        balanceOf[to] += amount;
    }

    function setMultiplier(uint256 m) external {
        require(m > 0);
        multiplier = m;
    }

    function setPaused(bool p) external {
        paused = p;
    }

    function setAuthorized(address who, bool yes) external {
        blocked[who] = !yes;
    }

    function isAuthorized(address who) external view returns (bool) {
        return !blocked[who] && !paused;
    }

    function approve(address spender, uint256 amount) external returns (bool) {
        allowance[msg.sender][spender] = amount;
        return true;
    }

    function transfer(address to, uint256 amount) external returns (bool) {
        _move(msg.sender, to, amount);
        return true;
    }

    function transferFrom(address from, address to, uint256 amount) external returns (bool) {
        uint256 a = allowance[from][msg.sender];
        require(a >= amount, "ALLOWANCE");
        if (a != type(uint256).max) allowance[from][msg.sender] = a - amount;
        _move(from, to, amount);
        return true;
    }

    function _move(address from, address to, uint256 amount) internal {
        require(!paused && !blocked[from] && !blocked[to], "POLICY");
        require(balanceOf[from] >= amount, "BALANCE");
        balanceOf[from] -= amount;
        balanceOf[to] += amount;
    }
}

contract MockOracle {
    struct Quote {
        uint256 price;
        uint256 updatedAt;
    }
    mapping(address => Quote) public quotes;

    function set(address token, uint256 price) external {
        require(price > 0);
        quotes[token] = Quote(price, block.timestamp);
    }
}

contract DemoExchange {
    MockOracle public immutable oracle;
    MockAsset public immutable cash;

    constructor(MockOracle o, MockAsset c) {
        oracle = o;
        cash = c;
    }

    function value(address token, uint256 amount) public view returns (uint256) {
        if (token == address(cash)) return amount;
        (uint256 p,) = oracle.quotes(token);
        return amount * MockAsset(token).multiplier() / 1e18 * p / 1e18;
    }

    function swap(address from, address to, uint256 amount, uint256 minOut) external returns (uint256 out) {
        uint256 unit = value(to, 1e18);
        require(unit > 0, "PRICE");
        out = value(from, amount) * 1e18 / unit;
        require(out >= minOut, "SLIPPAGE");
        require(MockAsset(from).transferFrom(msg.sender, address(this), amount));
        require(MockAsset(to).transfer(msg.sender, out));
    }
}

contract Boundfolio {
    address public immutable owner;
    address public immutable complianceAdmin;
    MockAsset public immutable cash;
    MockOracle public immutable oracle;
    DemoExchange public immutable exchange;
    uint256 public constant MAX_AGE = 36 hours;
    address[] public assets;
    mapping(address => bool) public supported;
    mapping(address => bool) public allowed;
    mapping(address => bool) public eligible;
    uint256 public maxWeightBps;
    uint256 public reserveBps;
    bool public mandateActive;
    uint256 public shares;
    event MandateApproved(uint256 maxWeightBps, uint256 reserveBps);
    event Deposited(uint256 value);
    event Rebalanced(address from, address to, uint256 amount, uint256 received);
    event EligibilitySet(address who, bool eligible);
    modifier onlyOwner() {
        require(msg.sender == owner, "OWNER");
        _;
    }
    modifier compliant() {
        require(eligible[owner], "ELIGIBILITY");
        _;
    }

    constructor(address user, MockAsset c, MockOracle o, DemoExchange e, address[] memory list) {
        owner = user;
        complianceAdmin = msg.sender;
        cash = c;
        oracle = o;
        exchange = e;
        for (uint256 i; i < list.length; i++) {
            require(list[i] != address(0) && !supported[list[i]] && list[i] != address(c));
            supported[list[i]] = true;
            assets.push(list[i]);
        }
    }

    function setEligibility(address who, bool yes) external {
        require(msg.sender == complianceAdmin, "ADMIN");
        eligible[who] = yes;
        emit EligibilitySet(who, yes);
    }

    function approveMandate(uint256 maxBps, uint256 reserve, bool[] calldata included, bool selfAttested)
        external
        onlyOwner
        compliant
    {
        require(selfAttested, "ATTEST");
        require(maxBps > 0 && maxBps <= 10000 && reserve <= 10000 && included.length == assets.length, "MANDATE");
        uint256 count;
        for (uint256 i; i < assets.length; i++) {
            allowed[assets[i]] = included[i];
            if (included[i]) count++;
        }
        require(count * maxBps >= 10000 - reserve, "INFEASIBLE");
        maxWeightBps = maxBps;
        reserveBps = reserve;
        mandateActive = true;
        if (shares > 0) _check();
        emit MandateApproved(maxBps, reserve);
    }

    function assetCount() external view returns (uint256) {
        return assets.length;
    }

    function priceValue(address token, uint256 amount) public view returns (uint256) {
        if (token == address(cash)) return amount;
        require(supported[token], "UNKNOWN");
        (uint256 p, uint256 t) = oracle.quotes(token);
        require(p > 0 && t <= block.timestamp && block.timestamp - t <= MAX_AGE, "STALE_NAV");
        return amount * MockAsset(token).multiplier() / 1e18 * p / 1e18;
    }

    function totalValue() public view returns (uint256 total) {
        total = cash.balanceOf(address(this));
        for (uint256 i; i < assets.length; i++) {
            total += priceValue(assets[i], MockAsset(assets[i]).balanceOf(address(this)));
        }
    }

    function _check() internal view {
        uint256 total = totalValue();
        require(total > 0, "EMPTY");
        require(cash.balanceOf(address(this)) * 10000 >= total * reserveBps, "RESERVE");
        for (uint256 i; i < assets.length; i++) {
            uint256 v = priceValue(assets[i], MockAsset(assets[i]).balanceOf(address(this)));
            require(v == 0 || allowed[assets[i]], "EXCLUDED");
            require(v * 10000 <= total * maxWeightBps, "MAX_WEIGHT");
        }
    }

    function deposit(uint256 cashAmount, uint256[] calldata amounts) external onlyOwner compliant {
        require(mandateActive && shares == 0 && amounts.length == assets.length, "DEPOSIT");
        if (cashAmount > 0) require(cash.transferFrom(msg.sender, address(this), cashAmount));
        for (uint256 i; i < assets.length; i++) {
            if (amounts[i] > 0) require(MockAsset(assets[i]).transferFrom(msg.sender, address(this), amounts[i]));
        }
        _check();
        shares = totalValue();
        emit Deposited(shares);
    }

    function rebalance(address from, address to, uint256 amount, uint256 minOut) external onlyOwner compliant {
        require(mandateActive && shares > 0 && from != to && amount > 0, "REBALANCE");
        require((from == address(cash) || supported[from]) && (to == address(cash) || supported[to]), "UNKNOWN");
        require(to == address(cash) || allowed[to], "EXCLUDED");
        uint256 beforeValue = totalValue();
        require(MockAsset(from).approve(address(exchange), amount));
        uint256 out = exchange.swap(from, to, amount, minOut);
        require(totalValue() + 1 >= beforeValue, "VALUE_LOSS");
        _check();
        emit Rebalanced(from, to, amount, out);
    }

    // Exit remains available even if eligibility is revoked or NAV is stale.
    function withdrawAll() external onlyOwner {
        require(shares > 0, "EMPTY");
        shares = 0;
        uint256 amount = cash.balanceOf(address(this));
        if (amount > 0) require(cash.transfer(owner, amount));
        for (uint256 i; i < assets.length; i++) {
            MockAsset token = MockAsset(assets[i]);
            amount = token.balanceOf(address(this));
            if (amount > 0) require(token.transfer(owner, amount));
        }
    }
}
