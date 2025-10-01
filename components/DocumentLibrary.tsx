import React, { useState } from 'react';
// FIX: Corrected import path for documentData
import { sampleDocuments } from '../documentData';
// FIX: Corrected import path for types
import type { Document } from '../types';
import DocumentViewerModal from './DocumentViewerModal';

const DocumentLibrary: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);

  return (
    <div>
      <h3 className="text-lg font-medium mb-3 text-gray-800">Biblioteca de Documentos</h3>
      <div className="space-y-2">
        {sampleDocuments.map(doc => (
          <button key={doc.id} onClick={() => setSelectedDoc(doc)} className="w-full text-left p-2 bg-gray-50 hover:bg-gray-100 rounded">
            {doc.title}
          </button>
        ))}
      </div>
      {selectedDoc && <DocumentViewerModal document={selectedDoc} onClose={() => setSelectedDoc(null)} />}
    </div>
  );
};

export default DocumentLibrary;