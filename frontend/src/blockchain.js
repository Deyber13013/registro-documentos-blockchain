import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "./constants";

export const getContract = async () => {
  if (!window.ethereum) throw new Error("Por favor, instala MetaMask");

  try {
    // Intentar cambiar a la red Polygon Amoy (0x13882)
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: '0x13882' }],
    });
  } catch (error) {
    // Si el error es 4902, es que la red no está agregada (aunque en tu caso ya está)
    if (error.code === 4902) {
      alert("Por favor, asegúrate de tener la red Polygon Amoy agregada en MetaMask.");
    }
    console.error("Error al cambiar de red:", error);
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
};