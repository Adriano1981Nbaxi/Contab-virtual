import React from 'react';
// FIX: Corrected import path for types
import type { User, Company, JournalEntry, Account, Theme, Scenario } from '../types';
// FIX: Corrected import path for constants
import { SCENARIOS } from '../constants';
import Header from './Header';
import ScenarioViewer from './ScenarioViewer';
import JournalEntryForm from './JournalEntryForm';
import JournalLog from './JournalLog';
import FinancialStatements from './FinancialStatements';

interface AccountingLabProps {
    user: User;
    company: Company;
    onUpdateCompany: (company: Company) => void;
    onGoToDashboard: () => void;
    onLogout: () => void;
    onUpgrade: () => void;
    addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
    theme: Theme;
    onThemeChange: (theme: Theme) => void;
    onNavigateToProfile: () => void;
    guestEmail: string;
}

const AccountingLab: React.FC<AccountingLabProps> = ({
    user, company, onUpdateCompany, onGoToDashboard, onLogout, onUpgrade, 
    addNotification, theme, onThemeChange, onNavigateToProfile, guestEmail
}) => {
    
    const handleAddEntry = (newEntry: Omit<JournalEntry, 'id'>, wasCorrect: boolean): boolean => {
        if (company.mode === 'practice') {
            if (wasCorrect) {
                addNotification("Lançamento correto! Excelente trabalho.", 'success');
            } else {
                addNotification("O seu lançamento não está correto. Reveja as contas ou os valores e tente novamente.", 'error');
                return false; // Don't update state, don't clear form
            }
        }

        const updatedAccounts = JSON.parse(JSON.stringify(company.chartOfAccounts));
        
        newEntry.lines.forEach(line => {
            const account = updatedAccounts.find((acc: Account) => acc.id === line.accountId);
            if (!account) return;

            if (line.type === 'debit') {
                if (['Asset', 'Expense'].includes(account.type)) {
                    account.balance += line.amount;
                } else {
                    account.balance -= line.amount;
                }
            } else { // credit
                if (['Liability', 'Equity', 'Revenue'].includes(account.type)) {
                    account.balance += line.amount;
                } else {
                    account.balance -= line.amount;
                }
            }
        });
        
        const updatedCompany: Company = {
            ...company,
            journalEntries: [{ ...newEntry, id: new Date().getTime() }, ...company.journalEntries],
            chartOfAccounts: updatedAccounts,
        };
        
        onUpdateCompany(updatedCompany);
        if(company.mode === 'work') {
            addNotification("Lançamento registado com sucesso!", 'success');
        }
        return true; // Submission was successful, form can be cleared
    };

    const handleNextScenario = () => {
        const applicableScenarios = SCENARIOS.filter(s => s.activities === 'all' || s.activities.includes(company.activity));
        const currentIndex = applicableScenarios.findIndex(s => s.id === company.currentScenarioId);
        
        let nextScenarioId;
        if (currentIndex > -1 && currentIndex < applicableScenarios.length - 1) {
            nextScenarioId = applicableScenarios[currentIndex + 1].id;
        } else {
            // Loop back to the first applicable scenario
            nextScenarioId = applicableScenarios[0]?.id || 1;
             addNotification("Cenários concluídos! A reiniciar a sequência.", 'info');
        }

        onUpdateCompany({ ...company, currentScenarioId: nextScenarioId });
    };

    const handleResetSimulation = () => {
        if (window.confirm("Tem a certeza que quer reiniciar a simulação? Todos os lançamentos serão apagados.")) {
            const firstScenarioId = SCENARIOS.find(s => s.activities === 'all' || s.activities.includes(company.activity))?.id || 1;
            const cleanAccounts = company.chartOfAccounts.map(acc => ({...acc, balance: 0}));

            onUpdateCompany({
                ...company,
                journalEntries: [],
                chartOfAccounts: cleanAccounts,
                currentScenarioId: firstScenarioId
            });
            addNotification("Simulação reiniciada.", "info");
        }
    };
    
    const activeScenario = SCENARIOS.find(s => s.id === company.currentScenarioId);

    return (
        <div className="min-h-screen bg-slate-100">
            <Header 
                user={user}
                companyName={company.name}
                onLogout={onLogout}
                onUpgrade={onUpgrade}
                onGoToDashboard={onGoToDashboard}
                theme={theme}
                onThemeChange={onThemeChange}
                onNavigateToProfile={onNavigateToProfile}
                guestEmail={guestEmail}
            />
            <main className="container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Left Column (Main actions) */}
                    <div className="lg:col-span-3 space-y-8">
                        {company.mode === 'practice' && activeScenario ? (
                            <ScenarioViewer 
                                user={user}
                                scenario={activeScenario} 
                                onNextScenario={handleNextScenario}
                                onReset={handleResetSimulation}
                                onUpgrade={onUpgrade}
                            />
                        ) : (
                            company.mode === 'work' ? (
                                <div className="bg-white p-6 rounded-lg shadow-md border">
                                    <h2 className="text-xl font-semibold text-gray-700">Modo de Trabalho Real</h2>
                                    <p className="text-sm text-gray-600 mt-2">Está no modo de trabalho real. Não há cenários guiados. Use as abas de Faturação, Salários e outras para gerir as operações da sua empresa.</p>
                                </div>
                             ) : null
                        )}
                        <JournalEntryForm 
                            accounts={company.chartOfAccounts} 
                            onAddEntry={handleAddEntry} 
                            addNotification={addNotification}
                            isPracticeMode={company.mode === 'practice'}
                            currentScenarioSolution={(activeScenario as any)?.solution}
                        />
                        <JournalLog entries={company.journalEntries} accounts={company.chartOfAccounts} />
                    </div>

                    {/* Right Column (Financial Statements) */}
                    <div className="lg:col-span-2">
                        <FinancialStatements
                            accounts={company.chartOfAccounts}
                            isWorkMode={company.mode === 'work'}
                            company={company}
                            onUpdateCompany={onUpdateCompany}
                            addNotification={addNotification}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AccountingLab;
