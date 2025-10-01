

import React from 'react';
// FIX: Corrected import path for types
import type { Account } from '../types';

interface BalanceSheetProps {
  accounts: Account[];
}

const ReportRow: React.FC<{ label: string; value: number; isTotal?: boolean; isSub?: boolean; isHeader?: boolean }> = ({ label, value, isTotal = false, isSub = false, isHeader = false }) => {
  const formatCurrency = (val: number) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(val);
  return (
    <div className={`flex justify-between py-1.5 ${isTotal ? 'font-bold border-t mt-2 pt-2' : ''} ${isSub ? 'pl-4' : ''} ${isHeader ? 'font-semibold text-gray-700 pt-4' : ''}`}>
      <span className={isTotal ? 'text-gray-800' : 'text-gray-600'}>{label}</span>
      <span className={`font-mono ${isTotal ? 'text-blue-800' : 'text-gray-800'}`}>{formatCurrency(value)}</span>
    </div>
  );
};

const BalanceSheet: React.FC<BalanceSheetProps> = ({ accounts }) => {
  const assets = accounts.filter(a => a.type === 'Asset');
  const liabilities = accounts.filter(a => a.type === 'Liability');
  const equity = accounts.filter(a => a.type === 'Equity');

  const netIncome = accounts.filter(a => a.type === 'Revenue').reduce((sum, acc) => sum + acc.balance, 0) - accounts.filter(a => a.type === 'Expense').reduce((sum, acc) => sum + acc.balance, 0);

  const totalAssets = assets.reduce((sum, acc) => sum + acc.balance, 0);
  const totalLiabilities = liabilities.reduce((sum, acc) => sum + acc.balance, 0);
  const totalEquity = equity.reduce((sum, acc) => sum + acc.balance, 0) + netIncome;
  const totalLiabilitiesAndEquity = totalLiabilities + totalEquity;

  return (
    <div>
      <h3 className="text-lg font-medium mb-3 text-gray-800">Balanço Patrimonial</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
        <div>
          <h4 className="font-bold text-lg text-gray-800 border-b pb-2 mb-2">Ativo</h4>
          {assets.map(acc => <ReportRow key={acc.id} label={acc.name} value={acc.balance} isSub />)}
          <ReportRow label="Total do Ativo" value={totalAssets} isTotal />
        </div>
        <div>
          <h4 className="font-bold text-lg text-gray-800 border-b pb-2 mb-2">Passivo e Capital Próprio</h4>
          <ReportRow label="Passivo" value={0} isHeader />
          {liabilities.map(acc => <ReportRow key={acc.id} label={acc.name} value={acc.balance} isSub />)}
          <ReportRow label="Total do Passivo" value={totalLiabilities} isTotal />

          <ReportRow label="Capital Próprio" value={0} isHeader />
          {equity.map(acc => <ReportRow key={acc.id} label={acc.name} value={acc.balance} isSub />)}
          <ReportRow label="Resultado Líquido do Período" value={netIncome} isSub />
          <ReportRow label="Total do Capital Próprio" value={totalEquity} isTotal />

          <div className="border-t-2 border-gray-800 mt-4 pt-2">
            <ReportRow label="Total do Passivo e Capital Próprio" value={totalLiabilitiesAndEquity} isTotal />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BalanceSheet;