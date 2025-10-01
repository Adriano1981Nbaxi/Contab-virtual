import React, { useState, useRef, useEffect } from 'react';
// FIX: Corrected import path for types
import type { User, Company, Theme, FeasibilityStudy } from '../types';
import Header from './Header';
import UserGuide from './UserGuide';
import InteractiveChartOfAccounts from './InteractiveChartOfAccounts';
import Quiz from './Quiz';
import DocumentLibrary from './DocumentLibrary';
// FIX: Corrected import path for advertisementData
import { advertisements } from '../advertisementData';
import FeasibilityStudyContainer from './FeasibilityStudyContainer';

interface DashboardProps {
  user: User;
  companies: Company[];
  onCreateCompany: (name: string, activity: Company['activity'], mode: Company['mode']) => void;
  onSelectCompany: (companyId: string) => void;
  onLogout: () => void;
  onUpgrade: () => void;
  addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onNavigateToProfile: () => void;
  feasibilityStudies: FeasibilityStudy[];
  onSaveStudy: (study: FeasibilityStudy) => void;
  onDeleteStudy: (studyId: string) => void;
  guestEmail: string;
}

const CreateCompanyModal: React.FC<{
  onClose: () => void;
  onCreate: (name: string, activity: Company['activity'], mode: Company['mode']) => void;
  user: User;
  onUpgrade: () => void;
}> = ({ onClose, onCreate, user, onUpgrade }) => {
  const [name, setName] = useState('');
  const [activity, setActivity] = useState<Company['activity']>('Comércio');
  const [mode, setMode] = useState<Company['mode']>('practice');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      if (mode === 'work' && user.subscription === 'free') {
        onUpgrade();
        onClose();
        return;
      }
      onCreate(name, activity, mode);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Criar Nova Empresa</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Nome da Empresa</label>
                <input type="text" value={name} onChange={e => setName(e.target.value)} required className="mt-1 w-full p-2 border rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Ramo de Atividade</label>
                <select value={activity} onChange={e => setActivity(e.target.value as any)} className="mt-1 w-full p-2 border rounded-md bg-white">
                  <option value="Comércio">Comércio</option>
                  <option value="Serviços">Serviços</option>
                  <option value="Indústria">Indústria (Brevemente)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Modo de Operação</label>
                 <div className="mt-2 space-y-2">
                    <label className="flex items-center p-3 border rounded-md has-[:checked]:bg-primary-50 has-[:checked]:border-primary-500 cursor-pointer">
                        <input type="radio" name="mode" value="practice" checked={mode === 'practice'} onChange={() => setMode('practice')} className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"/>
                        <span className="ml-3 text-sm">
                            <span className="font-semibold block">Modo de Prática</span>
                            <span className="text-gray-500">Aprenda com cenários guiados e feedback.</span>
                        </span>
                    </label>
                     <label className="flex items-center p-3 border rounded-md has-[:checked]:bg-primary-50 has-[:checked]:border-primary-500 cursor-pointer">
                        <input type="radio" name="mode" value="work" checked={mode === 'work'} onChange={() => setMode('work')} className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"/>
                        <span className="ml-3 text-sm">
                             <span className="font-semibold block">Modo de Trabalho Real <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-1.5 py-0.5 rounded-full">PRO</span></span>
                             <span className="text-gray-500">Gestão real de faturas, salários e impostos.</span>
                        </span>
                    </label>
                 </div>
              </div>
            </div>
          </div>
          <div className="p-4 bg-gray-50 flex justify-end space-x-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-md bg-gray-200 hover:bg-gray-300">Cancelar</button>
            <button type="submit" className="px-4 py-2 text-sm rounded-md bg-primary-600 text-white hover:bg-primary-700">Criar Empresa</button>
          </div>
        </form>
      </div>
    </div>
  );
};


const Dashboard: React.FC<DashboardProps> = ({
  user, companies, onCreateCompany, onSelectCompany, onLogout, onUpgrade, addNotification,
  theme, onThemeChange, onNavigateToProfile, guestEmail, feasibilityStudies, onSaveStudy, onDeleteStudy
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  const studyTools = ['Guia Rápido', 'Plano de Contas', 'Documentos', 'Quiz Rápido', 'Estudos de Viabilidade'];
  const [activeTool, setActiveTool] = useState(studyTools[0]);
  const [isToolMenuOpen, setIsToolMenuOpen] = useState(false);
  const toolMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (toolMenuRef.current && !toolMenuRef.current.contains(event.target as Node)) {
            setIsToolMenuOpen(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const renderStudyTool = () => {
    switch (activeTool) {
      case 'Plano de Contas':
        return <InteractiveChartOfAccounts />;
      case 'Documentos':
        return <DocumentLibrary />;
      case 'Quiz Rápido':
        return <Quiz />;
      case 'Estudos de Viabilidade':
        return <FeasibilityStudyContainer 
            studies={feasibilityStudies}
            onSaveStudy={onSaveStudy}
            onDeleteStudy={onDeleteStudy}
            addNotification={addNotification}
            user={user}
            onUpgrade={onUpgrade}
        />;
      case 'Guia Rápido':
      default:
        return <UserGuide />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header
        user={user}
        onLogout={onLogout}
        onUpgrade={onUpgrade}
        theme={theme}
        onThemeChange={onThemeChange}
        onNavigateToProfile={onNavigateToProfile}
        guestEmail={guestEmail}
      />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Companies & Ads */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md border">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Minhas Empresas</h2>
                <button onClick={() => setShowCreateModal(true)} title="Criar Nova Empresa" className="px-3 py-1.5 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700">+</button>
              </div>
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {companies.map(company => (
                  <div key={company.id} onClick={() => onSelectCompany(company.id)} className="p-4 border rounded-md hover:shadow-lg transition-shadow cursor-pointer bg-white hover:border-primary-500">
                    <div className="flex justify-between items-start">
                        <h3 className="font-bold">{company.name}</h3>
                        {company.mode === 'work' && <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-1.5 py-0.5 rounded-full">PRO</span>}
                    </div>
                    <p className="text-sm text-gray-500">{company.activity} - Modo {company.mode === 'practice' ? 'Prática' : 'Trabalho'}</p>
                  </div>
                ))}
              </div>
            </div>
            {user.subscription === 'free' && advertisements.map(ad => (
                 <button key={ad.id} onClick={onUpgrade} className="w-full text-left bg-gradient-to-br from-primary-700 to-primary-500 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-1">
                     <div className="flex items-start space-x-4">
                        <div>
                             {ad.icon === 'star' && <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-300" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>}
                             {ad.icon === 'rocket' && <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
                        </div>
                        <div className="text-white">
                            <h3 className="font-bold">{ad.title}</h3>
                            <p className="text-sm opacity-90 mt-1">{ad.content}</p>
                            <span className="mt-3 inline-block text-sm font-semibold opacity-90 hover:opacity-100">{ad.cta} &rarr;</span>
                        </div>
                     </div>
                 </button>
            ))}
          </div>

          {/* Right Column: Study Tools */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-md border">
                <h2 className="text-xl font-semibold mb-4">Ferramentas de Estudo e Análise</h2>
                <div className="border-b border-gray-200">
                    {/* Desktop Tabs */}
                    <nav className="hidden md:flex -mb-px space-x-6 overflow-x-auto" aria-label="Tabs">
                    {studyTools.map(tool => (
                        <button
                        key={tool}
                        onClick={() => setActiveTool(tool)}
                        className={`${
                            activeTool === tool
                            ? 'border-primary-500 text-primary-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
                        >
                        {tool}
                        </button>
                    ))}
                    </nav>
                    {/* Mobile Dropdown */}
                    <div className="md:hidden relative" ref={toolMenuRef}>
                        <button
                            onClick={() => setIsToolMenuOpen(!isToolMenuOpen)}
                            className="w-full flex justify-between items-center px-4 py-2 text-left font-medium text-gray-700 bg-gray-50 border rounded-md hover:bg-gray-100"
                        >
                            <span>{activeTool}</span>
                            <svg className={`w-5 h-5 transition-transform ${isToolMenuOpen ? 'transform rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                        {isToolMenuOpen && (
                            <div className="absolute top-full left-0 w-full mt-1 bg-white border rounded-md shadow-lg z-10">
                                {studyTools.map(tool => (
                                    <button
                                        key={tool}
                                        onClick={() => {
                                            setActiveTool(tool);
                                            setIsToolMenuOpen(false);
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                        {tool}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <div className="mt-6">
                    {renderStudyTool()}
                </div>
            </div>
          </div>
        </div>
        {showCreateModal && <CreateCompanyModal onClose={() => setShowCreateModal(false)} onCreate={onCreateCompany} user={user} onUpgrade={onUpgrade} />}
      </main>
    </div>
  );
};

export default Dashboard;