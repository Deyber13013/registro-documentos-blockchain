export const CONTRACT_ADDRESS = "0xf4294591F01009Fd9F0050f6067272c4EcC12C8a";

export const ABI = [
  "function registerDocument(string _hash, string _cid, string _metadata) public",
  "function getDocument(string _hash) public view returns (string cid, string metadata, address owner, uint256 timestamp)",
  "event DocumentRegistered(string indexed hash, string cid, address indexed owner, uint256 timestamp)"
];