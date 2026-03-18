# registro-documentos-blockchain

## Descripción del sistema

Sistema basado en blockchain para registrar documentos mediante hash criptográfico, permitiendo verificar autenticidad, integridad y fecha de registro sin almacenar el documento completo en blockchain.

## Objetivo

Garantizar que un documento no haya sido alterado después de su registro.

## Arquitectura inicial

- Frontend web para carga y consulta de documentos
- Smart contract en blockchain
- Wallet MetaMask para firmar transacciones
- Red Polygon Amoy Testnet

## Flujo básico de transacción

1. Usuario carga documento
2. Se genera hash SHA-256
3. Se envía hash al smart contract
4. Blockchain registra hash y timestamp
5. Luego se puede verificar autenticidad comparando hashes

## Componentes principales

- Usuario
- Aplicación web
- Smart contract
- Blockchain
- MetaMask

## Diagrama simple de componentes

Usuario
↓
Aplicación Web
↓
MetaMask
↓
Smart Contract
↓
Polygon Amoy Testnet

Documento → Hash SHA-256 → Registro en blockchain

## Caso de uso seleccionado

Tema seleccionado: Registro de documentos.

El sistema permitirá registrar el hash de documentos digitales en blockchain para demostrar existencia, integridad y autenticidad.

Ejemplos de documentos:

- contratos
- certificados
- documentos institucionales
- evidencias digitales

## Beneficio principal

Si el documento cambia aunque sea una letra, el hash cambia completamente, permitiendo detectar alteraciones.
