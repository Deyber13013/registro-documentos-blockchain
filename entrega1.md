# Entrega 1 – Proyecto Registro de Documentos en Blockchain

## Nombre del proyecto

registro-documentos-blockchain

## Profesor

Dr. Andrés Gómez

## Estudiante

Est. Deyber Hernández González

## Tema seleccionado

Registro de documentos.

## Problema a resolver

Actualmente muchos documentos digitales pueden ser alterados, duplicados o compartidos sin una forma sencilla de demostrar su autenticidad, integridad y fecha de registro.

## Solución propuesta

Desarrollar una aplicación descentralizada que permita almacenar documentos digitales en IPFS y registrar en blockchain el CID del archivo junto con metadata relevante, de modo que posteriormente sea posible verificar su autenticidad e integridad.

## Arquitectura inicial

- Usuario
- Aplicación web
- MetaMask
- Smart contract
- IPFS
- Polygon Amoy Testnet

## Flujo de funcionamiento

1. El usuario selecciona un documento desde la aplicación web.
2. El documento se almacena en IPFS.
3. IPFS genera un CID único asociado al contenido.
4. La aplicación envía al smart contract el CID y la metadata del documento.
5. Blockchain almacena el registro de forma inmutable junto con la información de fecha y autor.
6. Posteriormente, el documento puede verificarse consultando el CID registrado y comparando su contenido.

## Resultado esperado

Permitir el almacenamiento distribuido de documentos y demostrar posteriormente su existencia, integridad y autenticidad mediante el registro inmutable del CID y la metadata en blockchain.
