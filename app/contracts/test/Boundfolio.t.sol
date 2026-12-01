// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "../src/Boundfolio.sol";

interface Vm {
    function warp(uint256) external;
    function prank(address) external;
    function expectRevert() external;
    function expectRevert(bytes calldata) external;
}

contract BoundfolioTest {
    Vm constant vm = Vm(address(uint160(uint256(keccak256("hevm cheat code")))));
    MockAsset cash;
    MockAsset a;
    MockAsset b;
    MockAsset c;
    MockOracle oracle;
    DemoExchange exchange;
    Boundfolio vault;
    address user = address(0x1234);

    function setUp() public {
        cash = new MockAsset("Demo USD", "dUSD", false);
        a = new MockAsset("Alpha", "ALPc", true);
        b = new MockAsset("Beta", "BETc", true);
        c = new MockAsset("Gamma", "GAMc", true);
        oracle = new MockOracle();
        oracle.set(address(a), 100e18);
        oracle.set(address(b), 100e18);
        oracle.set(address(c), 100e18);
        exchange = new DemoExchange(oracle, cash);
        address[] memory assets = new address[](3);
        assets[0] = address(a);
        assets[1] = address(b);
        assets[2] = address(c);
        vault = new Boundfolio(user, cash, oracle, exchange, assets);
        vault.setEligibility(user, true);
        cash.mint(user, 10000e18);
        a.mint(user, 100e18);
        b.mint(user, 100e18);
        c.mint(user, 100e18);
        cash.mint(address(exchange), 100000e18);
        a.mint(address(exchange), 1000e18);
        b.mint(address(exchange), 1000e18);
        c.mint(address(exchange), 1000e18);
        vm.prank(user);
        cash.approve(address(vault), type(uint256).max);
        vm.prank(user);
        a.approve(address(vault), type(uint256).max);
        vm.prank(user);
        b.approve(address(vault), type(uint256).max);
        vm.prank(user);
        c.approve(address(vault), type(uint256).max);
    }

    function mandate() internal {
        bool[] memory allowed = new bool[](3);
        allowed[0] = true;
        allowed[1] = true;
        allowed[2] = true;
        vm.prank(user);
        vault.approveMandate(4500, 1000, allowed, true);
    }

    function funded() internal {
        mandate();
        uint256[] memory amounts = new uint256[](3);
        amounts[0] = 30e18;
        amounts[1] = 30e18;
        amounts[2] = 30e18;
        vm.prank(user);
        vault.deposit(1000e18, amounts);
    }

    function testShowUs() public {
        funded();
        vm.prank(user);
        vault.rebalance(address(a), address(b), 5e18, 0);
        require(a.balanceOf(address(vault)) == 25e18);
        require(b.balanceOf(address(vault)) == 35e18);
    }

    function testOverweightRejectedOnChain() public {
        funded();
        vm.expectRevert(abi.encodeWithSignature("Error(string)", "MAX_WEIGHT"));
        vm.prank(user);
        vault.rebalance(address(a), address(b), 20e18, 0);
    }

    function testUnavailableRejected() public {
        funded();
        c.setAuthorized(address(vault), false);
        vm.expectRevert(abi.encodeWithSignature("Error(string)", "POLICY"));
        vm.prank(user);
        vault.rebalance(address(a), address(c), 1e18, 0);
    }

    function testUSOrUnattestedRejected() public {
        vault.setEligibility(user, false);
        bool[] memory allowed = new bool[](3);
        vm.expectRevert(abi.encodeWithSignature("Error(string)", "ELIGIBILITY"));
        vm.prank(user);
        vault.approveMandate(4500, 1000, allowed, true);
    }

    function testStaleRejected() public {
        funded();
        vm.warp(block.timestamp + 2 days);
        vm.expectRevert(abi.encodeWithSignature("Error(string)", "STALE_NAV"));
        vm.prank(user);
        vault.rebalance(address(a), address(b), 1e18, 0);
    }

    function testMultiplierChangesValue() public {
        funded();
        uint256 beforeValue = vault.totalValue();
        a.setMultiplier(2e18);
        require(vault.totalValue() == beforeValue + 3000e18);
    }

    function testExclusionAndCashReserve() public {
        funded();
        bool[] memory allowed = new bool[](3);
        allowed[0] = true;
        allowed[1] = true;
        vm.expectRevert();
        vm.prank(user);
        vault.approveMandate(4500, 1000, allowed, true);
        vm.expectRevert();
        vm.prank(user);
        vault.rebalance(address(cash), address(a), 500e18, 0);
    }

    function testPauseRejects() public {
        funded();
        b.setPaused(true);
        vm.expectRevert();
        vm.prank(user);
        vault.rebalance(address(a), address(b), 1e18, 0);
    }

    function testFalseAttestationRejected() public {
        bool[] memory included = new bool[](3);
        included[0] = true;
        included[1] = true;
        included[2] = true;
        vm.expectRevert(abi.encodeWithSignature("Error(string)", "ATTEST"));
        vm.prank(user);
        vault.approveMandate(4500, 1000, included, false);
    }

    function testNonAdminCannotGrantEligibility() public {
        vm.expectRevert(abi.encodeWithSignature("Error(string)", "ADMIN"));
        vm.prank(user);
        vault.setEligibility(user, true);
    }

    function testExitWithStaleNavAndRevokedEligibility() public {
        funded();
        vault.setEligibility(user, false);
        vm.warp(block.timestamp + 2 days);
        vm.prank(user);
        vault.withdrawAll();
        require(vault.shares() == 0);
        require(a.balanceOf(user) == 100e18);
    }
}
