export function revertMessage(error) {
  let current = error;
  while (current) {
    const reason = current.reason || current.data?.errorName;
    if (reason) {
      const descriptions = {
        MAX_WEIGHT: "Max-weight breach rejected on-chain",
        STALE_NAV: "Stale NAV rejected on-chain",
        ELIGIBILITY: "Eligibility check rejected on-chain",
        POLICY: "Asset policy rejected on-chain",
        ATTEST: "Attestation required on-chain",
        RESERVE: "Cash reserve breach rejected on-chain",
        EXCLUDED: "Excluded asset rejected on-chain",
      };
      return (
        (descriptions[reason] || "Contract rejected: " + reason) +
        " (" +
        reason +
        ")."
      );
    }
    current = current.cause;
  }
  return error.shortMessage || error.message || "Transaction rejected.";
}
