

import React from 'react';
// FIX: Corrected import path for types
import type { Account } from '../types';

interface IncomeStatementProps {
  accounts: Account[];
}

const ReportRow: React.FC<{ label: string; value: number; isTotal?: boolean; isSub?: boolean }> = ({ label, value, isTotal = false, isSub = false }) => {
  const formatCurrency = (val: number) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(val);
  return (
    <div className={`flex justify-between py-1.5 ${isTotal ? 'font-bold border-t mt-2 pt-2' : ''} ${isSub ? 'pl-4' : ''}`}>
      <span className={isTotal ? 'text-gray-800' : 'text-gray-600'}>{label}</span>
      <span className={`font-mono ${isTotal && value < 0 ? 'text-red-600' : isTotal ? 'text-green-700' : 'text-gray-800'}`}>{formatCurrency(value)}</span>
    </div>
  );
};

const IncomeStatement: React.FC<IncomeStatementProps> = ({ accounts }) => {
  const revenues = accounts.filter(a => a.type === 'Revenue');
  const expenses = accounts.filter(a => a.type === 'Expense');

  const totalRevenue = revenues.reduce((sum, acc) => sum + acc.balance, 0);
  const totalExpense = expenses.reduce((sum, acc) => sum + acc.balance, 0);
  const netIncome = totalRevenue - totalExpense;

  return (
    <div>
      <h3 className="text-lg font-medium mb-3 text-gray-800">Demonstração de Resultados</h3>
      <div className="space-y-1 text-sm">
        <p className="font-semibold text-gray-700">Rendimentos</p>
        {revenues.map(acc => <ReportRow key={acc.id} label={acc.name} value={acc.balance} isSub />)}
        <ReportRow label="Total de Rendimentos" value={totalRevenue} isTotal />
        
        <p className="font-semibold text-gray-700 pt-4">Gastos</p>
        {expenses.map(acc => <ReportRow key={acc.id} label={acc.name} value={acc.balance} isSub />)}
        <ReportRow label="Total de Gastos" value={totalExpense} isTotal />

        <div className="border-t-2 border-gray-800 mt-4 pt-2">
             <ReportRow label="Resultado Líquido" value={netIncome} isTotal/>
        </div>
      </div>
    </div>
  );
};

export default IncomeStatement;