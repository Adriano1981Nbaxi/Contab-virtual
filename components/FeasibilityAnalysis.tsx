import React, { useState, useMemo } from 'react';
// FIX: Corrected import path for types
import type { FeasibilityStudy, FeasibilityData, User } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

interface FeasibilityAnalysisProps {
  // Props for full interactive mode (Step 5)
  study?: FeasibilityStudy;
  onSave?: (study: FeasibilityStudy) => void;
  addNotification?: (message: string, type: 'success' | 'error' | 'info') => void;
  user?: User;
  onUpgrade?: () => void;
  
  // Props for simple calculator mode (Steps 1-4)
  a?: Partial<FeasibilityData['financialProjections']>;
}

const formatCurrency = (value: number = 0) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);

const FeasibilityAnalysis: React.FC<FeasibilityAnalysisProps> = ({ study, onSave, addNotification, user, onUpgrade, a }) => {
  const [isLoading, setIsLoading] = useState(false);

  const analysisData = useMemo(() => {
    const data = a || study?.data.financialProjections;
    const { initialInvestment = 0, monthlyRevenue = 0, monthlyExpenses = 0 } = data || {};
    const monthlyProfit = monthlyRevenue - monthlyExpenses;
    const breakEvenUnits = monthlyRevenue > 0 ? (monthlyExpenses / (monthlyRevenue / 1)) : 0; // Assuming unit is 1 for simplicity
    const roiMonths = monthlyProfit > 0 ? initialInvestment / monthlyProfit : Infinity;

    return {
      monthlyProfit,
      breakEvenUnits,
      roiMonths
    };
  }, [a, study]);

  // If 'study' is not passed, we're in simple calculator mode
  if (!study || !onSave || !addNotification || !user || !onUpgrade) {
    return (
       <div className="bg-gray-50 p-4 rounded-lg border h-full">
            <h3 className="font-semibold text-gray-700 mb-3">Análise em Tempo Real</h3>
            <div className="space-y-3 text-sm">
                <div>
                    <p className="font-medium">Lucro Mensal Projetado</p>
                    <p className={`font-mono text-lg font-bold ${analysisData.monthlyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatCurrency(analysisData.monthlyProfit)}</p>
                </div>
                 <div>
                    <p className="font-medium">Ponto de Equilíbrio (Vendas/Mês)</p>
                    <p className="font-mono text-lg">{analysisData.monthlyRevenue > 0 ? `~${Math.ceil(analysisData.breakEvenUnits).toLocaleString('pt-AO')} vendas` : 'N/A'}</p>
                </div>
                 <div>
                    <p className="font-medium">Retorno do Investimento (ROI)</p>
                    <p className="font-mono text-lg">{isFinite(analysisData.roiMonths) ? `${Math.ceil(analysisData.roiMonths)} meses` : 'Não alcançável'}</p>
                </div>
            </div>
       </div>
    );
  }


  const generatePrompt = () => {
      const { data } = study;
      return `
        Analyze the following business idea for a feasibility study in Angola. Provide a concise analysis in Portuguese (Angola) based ONLY on the provided data.
        
        Project Name: ${study.projectName}
        Location: ${data.projectLocation || 'N/A'}
        Description: ${data.projectDescription || 'N/A'}
        Initial Investment: ${data.financialProjections?.initialInvestment || 0} AOA
        Monthly Revenue: ${data.financialProjections?.monthlyRevenue || 0} AOA
        Monthly Expenses: ${data.financialProjections?.monthlyExpenses || 0} AOA

        Your response must be a JSON object.
      `;
  }
  
  const handleAnalyze = async () => {
    if (user.subscription === 'free') {
        addNotification("A Análise com IA é um recurso Premium.", 'info');
        onUpgrade();
        return;
    }

    setIsLoading(true);
    addNotification("A IA está a analisar o seu projeto. Isto pode demorar um momento...", 'info');
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: generatePrompt(),
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        analysis: { type: Type.STRING, description: "A detailed feasibility analysis (max 150 words) in Portuguese covering strengths and weaknesses." },
                        recommendation: { type: Type.STRING, enum: ['Recomendado', 'Recomendado com Cautela', 'Não Recomendado'] },
                        confidenceScore: { type: Type.NUMBER, description: "A confidence score from 0 to 100 on the project's success." },
                    }
                }
            }
        });
        
        const result = JSON.parse(response.text);
        
        const updatedStudy: FeasibilityStudy = {
            ...study,
            status: 'Concluído',
            data: {
                ...study.data,
                analysis: result.analysis,
                recommendation: result.recommendation,
                confidenceScore: result.confidenceScore,
            },
        };
        onSave(updatedStudy);
        addNotification("Análise concluída com sucesso!", 'success');
    } catch (error) {
        console.error("Error analyzing feasibility:", error);
        addNotification("Ocorreu um erro ao analisar o projeto. Tente novamente.", 'error');
    } finally {
        setIsLoading(false);
    }
  };
  
  const isCompleted = study.status === 'Concluído';

  if (isCompleted) {
    return (
        <div>
            <h4 className="font-semibold text-gray-700 mb-2">Relatório de Análise (IA)</h4>
             <div className="bg-primary-50 p-4 rounded-md border border-primary-200 text-sm space-y-3">
                <div className="text-center">
                    <p className="font-medium text-primary-700">Recomendação</p>
                    <p className="font-bold text-lg text-primary-800">{study.data.recommendation}</p>
                </div>
                 <div className="text-center">
                    <p className="font-medium text-primary-700">Pontuação de Confiança</p>
                    <p className="font-bold text-lg text-primary-800">{study.data.confidenceScore}%</p>
                </div>
                <div>
                    <p className="font-medium text-primary-700">Análise:</p>
                    <p className="whitespace-pre-wrap text-gray-800">{study.data.analysis}</p>
                </div>
             </div>
        </div>
    );
  }

  return (
    <div className="text-center bg-gray-50 p-6 rounded-lg border flex flex-col items-center justify-center h-full">
         <h3 className="font-semibold text-lg mb-2">Pronto para a Análise Final?</h3>
         <p className="text-sm text-gray-600 mb-4">Clique no botão abaixo para que a nossa Inteligência Artificial analise a viabilidade do seu projeto com base nos dados fornecidos.</p>
        <button onClick={handleAnalyze} disabled={isLoading} className="w-full px-4 py-3 text-sm font-medium rounded-md bg-green-600 text-white hover:bg-green-700 disabled:bg-green-300 flex items-center justify-center">
            {isLoading ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    A Analisar...
                </>
            ) : 'Gerar Análise com IA (Recurso PRO)'}
        </button>
    </div>
  );
};

export default FeasibilityAnalysis;