'use client'
import { useState } from 'react';
import { getContract } from '../blockchain';

const PINATA_JWT = "JWT_DE_PINATA_EMPIEZA_CON_eyJ...";

export default function Home() {
  const [file, setFile] = useState(null); // guardamos el ARCHIVO
  const [searchHash, setSearchHash] = useState("");
  const [status, setStatus] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Sube el archivo real a Pinata (IPFS)
const uploadToIPFS = async (fileToUpload) => {
    try {
      setStatus("Subiendo archivo físico a la red IPFS...");
      const formData = new FormData();
      formData.append('file', fileToUpload);

      // Metadatos opcionales para Pinata
      const metadata = JSON.stringify({
        name: fileToUpload.name,
        keyvalues: {
          project: "TEC_Blockchain_Cert",
          mimeType: fileToUpload.type
        }
      });
      formData.append('pinataMetadata', metadata);

      const options = JSON.stringify({
        cidVersion: 1, // Usamos CID v1 (más moderno)
      });
      formData.append('pinataOptions', options);

      const res = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
        method: 'POST',
        headers: {
          // CORRECCIÓN: Se usa process.env.NEXT_PUBLIC_PINATA_JWT
          'Authorization': `Bearer ${process.env.NEXT_PUBLIC_PINATA_JWT}`
        },
        body: formData
      });

      if (!res.ok) {
        throw new Error("Fallo en la comunicación con Pinata API");
      }

      const responseData = await res.json();
      console.log("Archivo subido a IPFS exitosamente:", responseData);
      return responseData.IpfsHash; // Este es el CID/Hash real extraído del contenido

    } catch (error) {
      console.error("Error subiendo a IPFS:", error);
      throw new Error("No se pudo subir el archivo a IPFS. Verifique su conexión.");
    }
  };

  // Función para REGISTRAR (Actualizada para el flujo automático)
  const register = async () => {
    try {
      if (!file) return setStatus("Por favor, seleccione un archivo físico primero.");
      if (PINATA_JWT.includes("PEGAR_AQUI")) return setStatus("Error: No se ha configurado la API Key de Pinata.");
      
      setIsLoading(true);
      setStatus("Iniciando proceso de certificación...");
      
      // PASO A: Subida real a IPFS para extraer el CID/Hash automáticamente
      const realCID = await uploadToIPFS(file);
      
      setStatus(`Archivo validado. Hash/CID extraído: ${realCID.substring(0,10)}... Conectando con MetaMask...`);
      
      const contract = await getContract();

      // Verificamos si ya existe usando el CID REAL
      try {
        await contract.getDocument(realCID);
        setIsLoading(false);
        return setStatus("Error: Este documento ya está certificado en la Blockchain.");
      } catch (e) {
        // Si falla, significa que NO existe, procedemos a registrar.
        console.log("Hash verificado como único.");
      }

      setStatus("Esperando firma de transacción en MetaMask...");

      // PASO B: Registro inmutable On-chain (Usando el CID real como hash y CID)
      // Ajustamos metadatos genéricos y subimos Gas para Amoy
      const tx = await contract.registerDocument(
        realCID,             // El Hash AHORA ES el CID, extraído del documento
        realCID,             // El CID es el mismo CID
        `Certificado_Oficial_${file.name}`, // Usamos el nombre solo como metadata extra
        {
          gasLimit: 400000, 
          maxPriorityFeePerGas: 50000000000, // 50 Gwei
          maxFeePerGas: 70000000000          // 70 Gwei
        }
      );
      
      setStatus("Transacción enviada. Esperando confirmación de la red (inmutabilidad)...");
      await tx.wait();
      
      setStatus(`¡Documento '${file.name}' certificado con éxito! Hash real: ${realCID}`);
      setFile(null); // Limpiamos el selector
      // Limpiar el input file manualmente es complejo en React controlado, 
      // pero el estado ya está limpio.

    } catch (error) {
      console.error(error);
      setStatus(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const verify = async () => {
    try {
      if (!searchHash) return setStatus("Ingrese un Hash/CID para validar.");
      setSearchResult(null);
      setStatus("Consultando base de datos distribuida...");
      
      const contract = await getContract();
      
      const doc = await contract.getDocument(searchHash);

      setSearchResult({
        cid: doc[0],
        metadata: doc[1],
        owner: doc[2],
        date: new Date(Number(doc[3]) * 1000).toLocaleString()
      });
      setStatus("Verificación exitosa: Documento Original.");
      
    } catch (error) {
      console.error(error);
      setStatus("El documento no se encuentra en el registro oficial (posible falsificación).");
    }
  };

  return (
    <div className="p-10 font-sans max-w-4xl mx-auto bg-white min-h-screen">
      <header className="mb-10 text-center border-b pb-5">
        <h1 className="text-3xl font-bold text-slate-800 uppercase tracking-tight">
          Sistema de Registro de Documentos
        </h1>
        <p className="text-slate-600 mt-2">Est. Deyber Hernández González</p>
      </header>
      
      <div className="space-y-8">
        {/* SECCIÓN DE REGISTRO (Totalmente Cambiada) */}
        <section className="p-8 border rounded-2xl shadow-sm bg-slate-50 border-slate-200">
          <h2 className="text-xl font-bold mb-1 text-slate-700">Módulo de Registro</h2>
          <p className="text-sm text-slate-600 mb-6">El sistema extraerá automáticamente el Hash/CID del archivo físico al subirlo a IPFS.</p>
          
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 bg-white text-center mb-4">
            <input 
              type="file"
              id="fileInput"
              className="hidden" // Escondemos el feo input por defecto
              onChange={(e) => setFile(e.target.files[0])}
            />
            <label htmlFor="fileInput" className="cursor-pointer block">
              <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="mt-2 block text-sm font-medium text-slate-700">
                {file ? `Archivo seleccionado: ${file.name}` : "Haga clic para seleccionar documento físico"}
              </span>
              <span className="mt-1 block text-xs text-slate-500">PDF, PNG, JPG (Máx 10MB)</span>
            </label>
          </div>

          <button 
            onClick={register} 
            disabled={isLoading || !file}
            className={`font-bold py-3 rounded-xl w-full transition-all flex items-center justify-center gap-2 ${
              isLoading || !file
                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                : "bg-slate-800 hover:bg-black text-white"
            }`}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Procesando certificación...
              </>
            ) : "Registrar Documento "}
          </button>
        </section>

        {/* SECCIÓN DE VERIFICACIÓN (Igual, pero con textos más técnicos) */}
        <section className="p-8 border rounded-2xl shadow-sm bg-white border-slate-200">
          <h2 className="text-xl font-bold mb-1 text-slate-700">Módulo de Validación</h2>
          <p className="text-sm text-slate-600 mb-6">Ingrese el CID/Hash extraído del documento original para verificar su inmutabilidad.</p>
          <input 
            className="border-2 border-slate-300 p-3 w-full mb-4 text-black rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition-all"
            placeholder="Pegue aquí el Hash/CID a validar (ej: bafybe...)"
            value={searchHash}
            onChange={(e) => setSearchHash(e.target.value)}
          />
          <button onClick={verify} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl w-full transition-all">
            Validar Documento
          </button>

          {searchResult && (
            <div className="mt-6 p-6 border-l-4 border-green-500 bg-green-50 rounded-xl shadow-inner text-sm space-y-2 text-slate-700">
              <p><strong>✅ Estado:</strong> Documento Original y Verificado</p>
              <p><strong>📅 Sello de Tiempo (Blockchain):</strong> {searchResult.date}</p>
              <p className="break-all"><strong>👤 Dirección Emisora (Owner):</strong> {searchResult.owner}</p>
              <p className="break-all"><strong>🔗 Puntero IPFS (CID):</strong> {searchResult.cid}</p>
              <p><strong>📝 Etiqueta:</strong> {searchResult.metadata}</p>
              <a 
                href={`https://ipfs.io/ipfs/${searchResult.cid}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block mt-2 text-green-700 underline font-medium"
              >
                Ver archivo físico en IPFS
              </a>
            </div>
          )}
        </section>
      </div>

      <footer className="mt-12 p-5 bg-slate-100 rounded-xl text-center border border-slate-200">
        <p className="font-mono text-xs text-slate-600 uppercase tracking-widest">
          Estado del Sistema: <span className="font-bold text-slate-800">{status || "Listo para operar"}</span>
        </p>
      </footer>
    </div>
  );
}