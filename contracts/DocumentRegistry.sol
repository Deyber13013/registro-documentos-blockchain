// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract DocumentRegistry {
    struct Document {
        string hash;
        string cid;
        string metadata;
        address owner;
        uint256 timestamp;
    }

    // CAMBIO: De private a public para que el frontend pueda consultar fácilmente los datos del doc 
    mapping(string => Document) public documents;

    event DocumentRegistered(string indexed hash, string cid, address indexed owner, uint256 timestamp);

    function registerDocument(string memory _hash, string memory _cid, string memory _metadata) public {
        require(bytes(_hash).length > 0, "El hash es obligatorio");
        require(bytes(_cid).length > 0, "El CID de IPFS es obligatorio");
        require(bytes(documents[_hash].hash).length == 0, "Este documento ya fue registrado");

        documents[_hash] = Document({
            hash: _hash,
            cid: _cid,
            metadata: _metadata,
            owner: msg.sender,
            timestamp: block.timestamp
        });

        emit DocumentRegistered(_hash, _cid, msg.sender, block.timestamp);
    }

    // Esta función sigue siendo útil para devolver varios valores formateados
    function getDocument(string memory _hash) public view returns (string memory cid, string memory metadata, address owner, uint256 timestamp) {
        require(bytes(documents[_hash].hash).length != 0, "Documento no encontrado");
        Document memory doc = documents[_hash];
        return (doc.cid, doc.metadata, doc.owner, doc.timestamp);
    }
}