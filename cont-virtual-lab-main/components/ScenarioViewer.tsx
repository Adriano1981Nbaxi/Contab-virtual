import React, { useState } from 'react';
// FIX: Corrected import path for types
import type { Scenario, User } from '../types';
import { GoogleGenAI } from "@google/genai";

interface ScenarioViewerProps {
    user: User;
    scenario: Scenario;
    onNextScenario: () => void;
    onReset: () => void;
    onUpgrade: () => void;
}

const ScenarioViewer: React.FC<ScenarioViewerProps> = ({ user, scenario, onNextScenario, onReset, onUpgrade }) => {
    const [hint, setHint] = useState<string | null>(scenario.hint || null);
    const [isLoadingHint, setIsLoadingHint] = useState(false);
    const [viewMode, setViewMode] = useState<'technical' | 'simple'>('technical');

    const getAIAssistance = async () => {
        if (user.subscription === 'free') {
             onUpgrade();
             return;
        }
        setIsLoadingHint(true);
        setHint(null);
        try {
            // FIX: Initialize with named apiKey parameter as per documentation
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
            
            const response = await ai.models.generateContent({
                // FIX: Use recommended model 'gemini-2.5-flash'
                model: "gemini-2.5-flash",
                // FIX: Use 'contents' property for the prompt, using the technical description for accuracy
                contents: `You are an accounting tutor. Explain the journal entry for the following scenario in simple terms. Scenario: "${scenario.description.technical}"`,
                config: {
                    systemInstruction: "You are an expert accounting tutor for students in Angola. Provide hints in Portuguese (Angola). Be encouraging and clear. Do not explain the concepts, just provide the journal entry and a short explanation.",
                }
            });
            
            // FIX: Access text directly from response
            setHint(response.text);
        } catch (error) {
            console.error("Error getting AI hint:", error);
            setHint("Desculpe, não foi possível obter uma dica agora. Tente novamente mais tarde.");
        } finally {
            setIsLoadingHint(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Cenário Prático</h2>
                <div className="flex items-center space-x-2 text-xs font-medium self-end sm:self-center">
                    <span className={viewMode === 'simple' ? 'text-primary-600 font-bold' : 'text-gray-500'}>Fácil</span>
                    <button
                        onClick={() => setViewMode(prev => prev === 'technical' ? 'simple' : 'technical')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${viewMode === 'technical' ? 'bg-gray-700' : 'bg-primary-500'}`}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${viewMode === 'technical' ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                    <span className={viewMode === 'technical' ? 'text-gray-800 font-bold' : 'text-gray-500'}>Técnico</span>
                </div>
            </div>
            <div className="flex justify-end items-center mb-4 space-x-2">
                 <button onClick={onReset} title="Reiniciar Simulação" className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0120.5 15M20 20l-1.5-1.5A9 9 0 013.5 9" />
                    </svg>
                </button>
                <button onClick={onNextScenario} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors">
                    Próximo Cenário
                </button>
            </div>
            <div className="space-y-3">
                <h3 className="font-bold text-gray-800">{scenario.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed min-h-[60px]">{scenario.description[viewMode]}</p>
                {hint && (
                     <div className="mt-4 p-3 bg-primary-50 border border-primary-200 rounded-md text-sm text-primary-800">
                        <p className="font-semibold mb-1">Dica do Tutor AI:</p>
                        <p className="whitespace-pre-wrap">{hint}</p>
                    </div>
                )}
                 {!hint && (
                    <button 
                        onClick={getAIAssistance} 
                        disabled={isLoadingHint} 
                        className="mt-2 text-sm font-medium w-full text-left flex items-center disabled:opacity-50"
                    >
                        {isLoadingHint ? (
                            <span className="text-primary-600 flex items-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                A obter dica...
                            </span>
                        ) : (
                           user.subscription === 'premium' ? <span className="text-primary-600 hover:text-primary-800">Pedir uma dica ao Tutor AI</span> : (
                               <span className="flex items-center text-yellow-600 hover:text-yellow-800">
                                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                                       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                   </svg>
                                   Upgrade para Premium para Dicas de IA
                               </span>
                           )
                        )}
                    </button>
                )}
            </div>
        </div>
    );
};

export default ScenarioViewer;