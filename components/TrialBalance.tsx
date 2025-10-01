

import React from 'react';
// FIX: Corrected import path for types
import type { Account } from '../types';

interface TrialBalanceProps {
  accounts: Account[];
}

const TrialBalance: React.FC<TrialBalanceProps> = ({ accounts }) => {
  let totalDebit = 0;
  let totalCredit = 0;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);
  };
  
  return (
    <div>
      <h3 className="text-lg font-medium mb-3 text-gray-800">Balancete de Verificação</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Conta</th>
              <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descrição</th>
              <th scope="col" className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Débito</th>
              <th scope="col" className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Crédito</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {accounts.map(account => {
              const isDebit = ['Asset', 'Expense'].includes(account.type);
              const balance = account.balance;
              
              if(isDebit) totalDebit += balance;
              else totalCredit += balance;

              if (balance === 0) return null;

              return (
                <tr key={account.id}>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{account.id}</td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{account.name}</td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500 text-right font-mono">{isDebit ? formatCurrency(balance) : '-'}</td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500 text-right font-mono">{!isDebit ? formatCurrency(balance) : '-'}</td>
                </tr>
              )
            })}
          </tbody>
          <tfoot className="bg-gray-100">
            <tr className="font-bold text-gray-800">
                <td colSpan={2} className="px-4 py-2 text-right text-sm">Totais</td>
                <td className="px-4 py-2 text-right text-sm font-mono">{formatCurrency(totalDebit)}</td>
                <td className="px-4 py-2 text-right text-sm font-mono">{formatCurrency(totalCredit)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default TrialBalance;