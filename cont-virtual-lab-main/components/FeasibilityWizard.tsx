import React, { useState, useEffect } from 'react';
// FIX: Corrected import path for types
import type { FeasibilityStudy, FeasibilityData, User } from '../types';
import FeasibilityAnalysis from './FeasibilityAnalysis';
import FeasibilityReportModal from './FeasibilityReportModal';

interface FeasibilityWizardProps {
  study: FeasibilityStudy | null;
  onSave: (study: FeasibilityStudy) => void;
  onCancel: () => void;
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  user: User;
  onUpgrade: () => void;
}

const steps = [
  "Informações",
  "Investimento",
  "Custos Mensais",
  "Receitas Mensais",
  "Análise (IA)"
];

const FeasibilityWizard: React.FC<FeasibilityWizardProps> = ({ study, onSave, onCancel, addNotification, user, onUpgrade }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FeasibilityData>({ financialProjections: { initialInvestment: 0, monthlyRevenue: 0, monthlyExpenses: 0 }});
  const [projectName, setProjectName] = useState('');
  const [projectLocation, setProjectLocation] = useState('');
  const [showReport, setShowReport] = useState(false);


  useEffect(() => {
    if (study) {
      setProjectName(study.projectName);
      setFormData(study.data);
      setProjectLocation(study.data.projectLocation || '');
    }
  }, [study]);
  
  const handleSave = () => {
    const newStudy: FeasibilityStudy = study ? { ...study } : {
        id: new Date().getTime().toString(),
        createdAt: new Date().toLocaleDateString('pt-AO'),
        status: 'Em Progresso',
        projectName: 'Novo Projeto',
        data: {},
    };

    newStudy.projectName = projectName.trim() || 'Projeto Sem Nome';
    newStudy.data = {
      ...formData,
      projectLocation: projectLocation.trim()
    };
    
    onSave(newStudy);
    addNotification("Progresso guardado!", 'info');
  };
  
  const handleFinalSave = (finalStudy: FeasibilityStudy) => {
      onSave(finalStudy);
      setShowReport(true);
  }

  const nextStep = () => {
    handleSave();
    if(currentStep < steps.length - 1) {
        setCurrentStep(s => s + 1);
    }
  };

  const prevStep = () => {
     if(currentStep > 0) {
        setCurrentStep(s => s - 1);
    }
  }

  const handleFinancialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      financialProjections: {
        ...prev.financialProjections,
        initialInvestment: prev.financialProjections?.initialInvestment || 0,
        monthlyRevenue: prev.financialProjections?.monthlyRevenue || 0,
        monthlyExpenses: prev.financialProjections?.monthlyExpenses || 0,
        [name]: Number(value)
      }
    }));
  };

  const renderStepContent = () => {
    switch(currentStep) {
      case 0:
        return (
          <>
            <h3 className="font-semibold text-lg mb-2">Informações Gerais do Projeto</h3>
            <p className="text-sm text-gray-500 mb-4">Comece por dar um nome, localização e uma descrição clara da sua ideia de negócio.</p>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Nome do Projeto</label>
                    <input type="text" value={projectName} onChange={e => setProjectName(e.target.value)} className="mt-1 w-full p-2 border rounded-md" />
                </div>
                 <div>
                    <label className="block text-sm font-medium">Localização do Projeto</label>
                    <input type="text" value={projectLocation} onChange={e => setProjectLocation(e.target.value)} className="mt-1 w-full p-2 border rounded-md" />
                </div>
                <div>
                    <label className="block text-sm font-medium">Descrição Resumida do Projeto</label>
                    <textarea value={formData.projectDescription || ''} onChange={e => setFormData(p => ({...p, projectDescription: e.target.value}))} rows={4} className="mt-1 w-full p-2 border rounded-md" />
                </div>
            </div>
          </>
        );
      case 1:
        return (
            <>
                <h3 className="font-semibold text-lg mb-2">Investimento Inicial</h3>
                <p className="text-sm text-gray-500 mb-4">Liste os custos necessários para arrancar com o negócio (obras, equipamento, licenças, etc.).</p>
                <div>
                    <label className="block text-sm font-medium">Total do Investimento Inicial (AOA)</label>
                    <input type="number" name="initialInvestment" value={formData.financialProjections?.initialInvestment || ''} onChange={handleFinancialChange} className="mt-1 w-full p-2 border rounded-md" />
                </div>
            </>
        );
      case 2:
        return (
            <>
                <h3 className="font-semibold text-lg mb-2">Custos Fixos e Variáveis Mensais</h3>
                 <p className="text-sm text-gray-500 mb-4">Estime todas as despesas mensais para manter o negócio a funcionar (renda, salários, marketing, matéria-prima, etc.).</p>
                <div>
                    <label className="block text-sm font-medium">Total das Despesas Mensais Estimadas (AOA)</label>
                    <input type="number" name="monthlyExpenses" value={formData.financialProjections?.monthlyExpenses || ''} onChange={handleFinancialChange} className="mt-1 w-full p-2 border rounded-md" />
                </div>
            </>
        );
      case 3:
        return (
            <>
                <h3 className="font-semibold text-lg mb-2">Projeção de Receitas Mensais</h3>
                <p className="text-sm text-gray-500 mb-4">Com base no seu preço e estimativa de vendas, qual será a receita mensal?</p>
                <div>
                    <label className="block text-sm font-medium">Receita Mensal Estimada (AOA)</label>
                    <input type="number" name="monthlyRevenue" value={formData.financialProjections?.monthlyRevenue || ''} onChange={handleFinancialChange} className="mt-1 w-full p-2 border rounded-md" />
                </div>
            </>
        );
       case 4:
            const studyForAnalysis = {
                id: study?.id || 'new',
                projectName: projectName,
                createdAt: study?.createdAt || new Date().toLocaleDateString('pt-AO'),
                status: study?.status || 'Em Progresso',
                data: {
                    ...formData,
                    projectLocation: projectLocation
                }
            };
            return (
                <FeasibilityAnalysis 
                    study={studyForAnalysis}
                    onSave={handleFinalSave}
                    addNotification={addNotification}
                    user={user}
                    onUpgrade={onUpgrade}
                />
            );
      default: return null;
    }
  }
  
  const analysisData = study?.data.financialProjections ? {
      initialInvestment: study.data.financialProjections.initialInvestment,
      monthlyRevenue: study.data.financialProjections.monthlyRevenue,
      monthlyExpenses: study.data.financialProjections.monthlyExpenses
  } : formData.financialProjections;


  return (
    <>
        <div className="bg-white p-6 rounded-lg shadow-md border">
            <h2 className="text-xl font-semibold mb-2">{projectName || "Novo Estudo de Viabilidade"}</h2>
            <div className="flex items-center space-x-2 my-4">
                {steps.map((step, index) => (
                    <React.Fragment key={index}>
                        <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= index ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                                {index + 1}
                            </div>
                        </div>
                        {index < steps.length - 1 && <div className={`flex-grow h-1 ${currentStep > index ? 'bg-primary-600' : 'bg-gray-200'}`}></div>}
                    </React.Fragment>
                ))}
            </div>
             <p className="text-center text-sm font-semibold text-gray-700 mb-6">{steps[currentStep]}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    {renderStepContent()}
                </div>
                <div className="md:col-span-1">
                    <FeasibilityAnalysis a={analysisData} />
                </div>
            </div>

            <div className="mt-8 flex justify-between items-center border-t pt-4">
                <button onClick={onCancel} className="text-sm text-gray-600 hover:underline">Voltar à Lista</button>
                <div className="flex items-center gap-2 flex-wrap justify-end">
                    {currentStep > 0 && (
                        <button onClick={prevStep} className="px-4 py-2 text-sm rounded-md bg-gray-200 hover:bg-gray-300">Anterior</button>
                    )}
                    {currentStep < steps.length - 2 && (
                        <button onClick={nextStep} className="px-4 py-2 text-sm rounded-md bg-primary-600 text-white hover:bg-primary-700">Guardar e Continuar</button>
                    )}
                     {currentStep === steps.length - 2 && (
                        <button onClick={nextStep} className="px-4 py-2 text-sm rounded-md bg-green-600 text-white hover:bg-green-700">Finalizar e Ir para Análise</button>
                    )}
                </div>
            </div>
        </div>
        {showReport && study?.status === 'Concluído' && (
            <FeasibilityReportModal study={study} onClose={() => setShowReport(false)} />
        )}
    </>
  );
};

export default FeasibilityWizard;