import React from 'react';
// FIX: Corrected import path for types
import type { JournalEntry, Account } from '../types';

interface JournalLogProps {
  entries: JournalEntry[];
  accounts: Account[];
}

const JournalLog: React.FC<JournalLogProps> = ({ entries, accounts }) => {
  const getAccountName = (id: string) => accounts.find(a => a.id === id)?.name || 'Conta desconhecida';
  const formatCurrency = (value: number) => new Intl.NumberFormat('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Diário de Lançamentos</h2>
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
        {entries.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="mt-2">Nenhum lançamento registado.</p>
                <p className="text-sm">Use o formulário acima para começar.</p>
            </div>
        ) : (
            entries.map(entry => (
            <div key={entry.id} className="border-b border-gray-200 pb-3 last:border-b-0">
              <div className="flex justify-between items-baseline mb-2">
                <p className="font-semibold text-gray-800">{entry.description}</p>
                <p className="text-xs text-gray-500">{entry.date}</p>
              </div>
              <table className="min-w-full text-sm">
                <tbody>
                  {entry.lines.map((line, index) => (
                    <tr key={index} className="odd:bg-white even:bg-slate-50">
                      <td className={`p-1 w-2/3 ${line.type === 'credit' ? 'pl-6' : 'pl-2'}`}>{getAccountName(line.accountId)}</td>
                      <td className={`p-1 w-1/3 text-right font-mono ${line.type === 'debit' ? 'text-gray-800' : 'text-gray-500'}`}>{formatCurrency(line.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            ))
        )}
      </div>
    </div>
  );
};

export default JournalLog;