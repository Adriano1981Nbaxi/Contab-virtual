import React, { useState } from 'react';
// FIX: Corrected import path for types
import type { Account, Company } from '../types';
import TrialBalance from './TrialBalance';
import IncomeStatement from './IncomeStatement';
import BalanceSheet from './BalanceSheet';
import Invoicing from './Invoicing';
import Payroll from './Payroll';
import Employees from './Employees';
import TaxReports from './TaxReports';

interface FinancialStatementsProps {
  accounts: Account[];
  isWorkMode?: boolean;
  company?: Company;
  onUpdateCompany?: (company: Company) => void;
  addNotification?: (message: string, type: 'success' | 'error' | 'info') => void;
}

const FinancialStatements: React.FC<FinancialStatementsProps> = ({ accounts, isWorkMode = false, company, onUpdateCompany, addNotification }) => {
  const practiceTabs = ['Balancete', 'Resultados', 'Balanço'];
  const workTabs = ['Faturação', 'Salários', 'Funcionários', 'Impostos', 'Balancete', 'Resultados', 'Balanço'];

  const tabs = isWorkMode ? workTabs : practiceTabs;
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const renderContent = () => {
    switch (activeTab) {
      case 'Balancete':
        return <TrialBalance accounts={accounts} />;
      case 'Resultados':
        return <IncomeStatement accounts={accounts} />;
      case 'Balanço':
        return <BalanceSheet accounts={accounts} />;
      case 'Faturação':
        if (isWorkMode && company && onUpdateCompany && addNotification) {
          return <Invoicing company={company} onUpdateCompany={onUpdateCompany} addNotification={addNotification} />;
        }
        return null;
      case 'Salários':
        if (isWorkMode && company && onUpdateCompany && addNotification) {
          return <Payroll company={company} onUpdateCompany={onUpdateCompany} addNotification={addNotification} />;
        }
        return null;
      case 'Funcionários':
         if (isWorkMode && company && onUpdateCompany && addNotification) {
          return <Employees company={company} onUpdateCompany={onUpdateCompany} addNotification={addNotification} />;
        }
        return null;
      case 'Impostos':
        return <TaxReports accounts={accounts} />;
      default:
        return <TrialBalance accounts={accounts} />;
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`${
                activeTab === tab
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-6">
        {renderContent()}
      </div>
    </div>
  );
};

export default FinancialStatements;