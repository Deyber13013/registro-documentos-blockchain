# 📜 Sistema de Registro de Documentos - Blockchain

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![Solidity](https://img.shields.io/badge/Solidity-0.8.24-363636?logo=solidity)
![Polygon](https://img.shields.io/badge/Polygon-Amoy_Testnet-8247E5?logo=polygon)
![IPFS](https://img.shields.io/badge/IPFS-Pinata-65C2CB?logo=ipfs)
![Ethers.js](https://img.shields.io/badge/Ethers.js-v6-2B3A67?logo=ethereum)

Sistema descentralizado (dApp) diseñado para garantizar la integridad, autenticidad y no repudio de documentos digitales físicos mediante una arquitectura de almacenamiento híbrido y registro inmutable en la red **Polygon Amoy**.

---

## 1. Descripción del Sistema y Arquitectura

El sistema resuelve el problema de la alteración de documentos digitales mediante la creación de una "huella digital" única basada estricta y matemáticamente en el contenido del archivo.

Para optimizar la eficiencia transaccional (Gas) y garantizar la escalabilidad, se implementa una **Arquitectura Híbrida**:

- **Capa Off-chain (Almacenamiento y Hashing):** Los archivos binarios físicos se alojan en la red distribuida **IPFS** (InterPlanetary File System) utilizando Pinata. Esta capa se encarga de la extracción criptográfica del **CID** (Content Identifier).
- **Capa On-chain (Consenso y Registro):** La Blockchain de **Polygon Amoy** (Smart Contract) actúa como un libro mayor inmutable donde se almacena exclusivamente el CID, el sello temporal (timestamp) y la dirección pública del registrador.

### El Principio de Identidad: Hash = CID

Cumpliendo con los estándares de direccionamiento por contenido (_Content-Addressing_), **el Hash del documento es exactamente el CID devuelto por IPFS**. El hash no es un nombre arbitrario ni un texto manual; es una derivación criptográfica directa del contenido binario del archivo físico ($H(Binario) = CID$). Cualquier alteración en el documento, por mínima que sea, generará un CID completamente distinto.

---

## 2. Tecnologías Utilizadas

- **Smart Contracts:** Solidity `^0.8.24`
- **Entorno Blockchain:** Hardhat + Ignition
- **Infraestructura On-chain:** Polygon Amoy Testnet (L2)
- **Infraestructura Off-chain:** Red IPFS (vía Pinata API REST)
- **Frontend Web3:** Next.js 15 (App Router) + Tailwind CSS
- **Integración y Firma:** Ethers.js v6 + Billetera MetaMask

---

## 3. Diagramas de Arquitectura y Componentes

### Diagrama de Componentes

Ilustración de la interacción directa entre el cliente, el sistema de archivos distribuidos y la máquina virtual de Ethereum (EVM).

```mermaid
graph TD
    A[Usuario / Interfaz Web] -->|Carga de Archivo Físico| B(Frontend Next.js)
    B -->|Upload Binario| C[Nodo IPFS - Pinata]
    C -->|Generación de CID/Hash| B
    B -->|Inyección de Instancia| D[MetaMask Provider]
    D -->|Firma y Envío On-chain| E[Smart Contract Polygon]
    E -->|Validación / Evento| B
```

### Flujo Secuencial de Transacciones (Ciclo de Vida)

Detalle del proceso automático y transparente para el usuario final.

```mermaid
sequenceDiagram
participant U as Usuario
participant F as Frontend (Next.js)
participant I as IPFS (Pinata Node)
participant M as MetaMask
participant B as Polygon Blockchain

    U->>F: Selecciona archivo físico y ejecuta registro
    F->>I: Sube archivo físico vía API (Automático)
    I-->>F: Retorna CID (Hash criptográfico del contenido)
    Note over F: El sistema asigna Hash = CID
    F->>M: Solicita firma de tx con parámetros (CID)
    M->>B: Ejecuta 'registerDocument' en Smart Contract
    B-->>F: Bloque minado (Inmutabilidad lograda)
    F-->>U: Muestra comprobante de validación
```

## 4. Estructura de Datos (Smart Contract)

El núcleo lógico en Solidity está diseñado para un acceso de complejidad $O(1)$ a las pruebas de existencia mediante mapeos:

```solidity
struct Document {
    string hash;       // CID devuelto por IPFS (Huella del archivo)
    string cid;        // Identificador de red IPFS (Coincide con el hash)
    string metadata;   // Etiqueta descriptiva
    address owner;     // Firma digital (msg.sender)
    uint256 timestamp; // Sello cronológico inmutable (block.timestamp)
}
mapping(string => Document) public documents;
```

## 5. Requisitos del Entorno de Desarrollo

Para la auditoría, compilación o ejecución local de este proyecto:

1. **Node.js** (v18 o superior) y gestor `npm`.
2. **MetaMask** configurado en la red **Polygon Amoy**.
3. **Fondos de prueba (POL)** para sufragar las comisiones de red (Gas Limit ajustado a `400,000` y Base Fee a `50 Gwei` para evitar congestión).
4. **API Key de Pinata (JWT)** configurada en el entorno para habilitar la carga física a IPFS.

---

## 6. Manual de Operación (Guía de Uso)

### Módulo de Emisión (Registro)

1. Conecte su billetera MetaMask a la red Polygon Amoy.
2. Utilice el selector de archivos para cargar el documento original físico (PDF, JPG, PNG).
3. Presione el botón de certificación. El sistema subirá el archivo a IPFS de manera invisible, extraerá el CID y abrirá MetaMask.
4. Confirme la transacción de red y espere el mensaje de éxito.

### Módulo de Validación (Auditoría Pública)

1. Obtenga el Hash/CID del documento que desea auditar.
2. Introdúzcalo en el motor de búsqueda del sistema.
3. El frontend consultará directamente el estado actual de la Blockchain (`getDocument()`).
4. Si el documento no ha sido alterado, se mostrará el certificado de autenticidad, la fecha de acuñación y la dirección pública del autor.

---

## 7. Glosario y Consideraciones de Seguridad

- **Integridad Referencial:** Garantía técnica de que el puntero (CID) guardado en el Smart Contract corresponde exacta y unívocamente al documento físico evaluado.
- **Pinning:** Estrategia aplicada en Pinata para asegurar que los archivos certificados no sean depurados por el _Garbage Collector_ de la red IPFS.
- **Seguridad de Llaves:** Bajo ninguna circunstancia se deben exponer los JWT de Pinata ni las Private Keys de despliegue de Hardhat en el control de versiones público.
