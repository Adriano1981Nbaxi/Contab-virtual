import React, { useState } from 'react';
// FIX: Corrected import path for types
import type { FeasibilityStudy, User } from '../types';
import FeasibilityWizard from './FeasibilityWizard';

interface FeasibilityStudyContainerProps {
  studies: FeasibilityStudy[];
  onSaveStudy: (study: FeasibilityStudy) => void;
  onDeleteStudy: (studyId: string) => void;
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  user: User;
  onUpgrade: () => void;
}

const FeasibilityStudyContainer: React.FC<FeasibilityStudyContainerProps> = ({ studies, onSaveStudy, onDeleteStudy, addNotification, user, onUpgrade }) => {
  const [activeStudy, setActiveStudy] = useState<FeasibilityStudy | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleSaveAndExit = (study: FeasibilityStudy) => {
    onSaveStudy(study);
    setActiveStudy(null); // Go back to list after saving
    setIsCreating(false);
  };
  
  const handleCreateNew = () => {
    setIsCreating(true);
    setActiveStudy(null);
  };
  
  if (isCreating || activeStudy) {
    return (
       <FeasibilityWizard
            study={activeStudy}
            onSave={handleSaveAndExit}
            onCancel={() => { setIsCreating(false); setActiveStudy(null); }}
            addNotification={addNotification}
            user={user}
            onUpgrade={onUpgrade}
       />
    );
  }

  return (
    <div>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-gray-800">Estudos de Viabilidade</h2>
            <button onClick={handleCreateNew} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700">+ Novo Estudo</button>
        </div>
        <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {studies.length > 0 ? studies.map(study => (
                 <div key={study.id} className="p-3 border rounded-md hover:shadow-md transition-shadow flex justify-between items-center group">
                    <div onClick={() => setActiveStudy(study)} className="flex-grow cursor-pointer">
                        <p className="font-bold">{study.projectName}</p>
                        <p className="text-xs text-gray-500">Criado em: {study.createdAt} | Status: {study.status}</p>
                    </div>
                    <button
                        onClick={(e) => { e.stopPropagation(); onDeleteStudy(study.id); }}
                        title="Apagar Estudo"
                        className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            )) : <p className="text-center text-gray-500 py-4">Nenhum estudo criado.</p>}
        </div>
    </div>
  );
};

export default FeasibilityStudyContainer;