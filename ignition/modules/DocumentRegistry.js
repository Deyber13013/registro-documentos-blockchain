const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("DocumentRegistryModule", (m) => {
  // Le decimos a Hardhat que prepare el despliegue del contrato "DocumentRegistry"
  const documentRegistry = m.contract("DocumentRegistry");

  // Retornamos la instancia para que Hardhat sepa qué desplegó
  return { documentRegistry };
});