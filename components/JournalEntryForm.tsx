import React, { useState } from 'react';
// FIX: Corrected import path for types
import type { Account, JournalEntry, JournalEntryLine } from '../types';

interface JournalEntryFormProps {
  accounts: Account[];
  onAddEntry: (entry: Omit<JournalEntry, 'id'>, wasCorrect: boolean) => boolean;
  addNotification: (message: string, type: 'error' | 'success' | 'info') => void;
  isPracticeMode: boolean;
  currentScenarioSolution?: {
    description: string;
    lines: { accountId: string; type: 'debit' | 'credit'; amount: number }[];
  }
}

const JournalEntryForm: React.FC<JournalEntryFormProps> = ({ accounts, onAddEntry, addNotification, isPracticeMode, currentScenarioSolution }) => {
  const [description, setDescription] = useState('');
  const [lines, setLines] = useState<Partial<JournalEntryLine>[]>([
    { type: 'debit', amount: 0 },
    { type: 'credit', amount: 0 }
  ]);
  const [lineErrors, setLineErrors] = useState<string[]>([]);

  const totalDebit = lines.reduce((sum, line) => (line.type === 'debit' ? sum + Number(line.amount || 0) : sum), 0);
  const totalCredit = lines.reduce((sum, line) => (line.type === 'credit' ? sum + Number(line.amount || 0) : sum), 0);
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01;

  const formatCurrency = (value: number) => new Intl.NumberFormat('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

  const handleLineChange = (index: number, field: keyof JournalEntryLine, value: any) => {
    const newLines = [...lines];
    newLines[index] = { ...newLines[index], [field]: value };
    setLines(newLines);
  };

  const addLine = () => setLines([...lines, { type: 'debit', amount: 0 }]);
  const removeLine = (index: number) => { if (lines.length > 2) setLines(lines.filter((_, i) => i !== index)); };

  const validateAccountNature = (line: JournalEntryLine) => {
    const account = accounts.find(a => a.id === line.accountId);
    if (!account) return false;
    if (line.type === 'debit' && ['Liability', 'Equity', 'Revenue'].includes(account.type)) return false;
    if (line.type === 'credit' && ['Asset', 'Expense'].includes(account.type)) return false;
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLineErrors([]);

    if (!isBalanced) { addNotification('O total de débitos deve ser igual ao total de créditos.', 'error'); return; }
    if (totalDebit === 0) { addNotification('O valor do lançamento não pode ser zero.', 'error'); return; }
    if (!description.trim()) { addNotification('Por favor, adicione uma descrição para o lançamento.', 'error'); return; }
    if (lines.some(l => !l.accountId || !l.amount)) { addNotification('Todas as linhas devem ter uma conta e um valor selecionados.', 'error'); return; }
    if (lines.some(l => !validateAccountNature(l as JournalEntryLine))) { addNotification('Alguma linha tem tipo incompatível com a natureza da conta.', 'error'); return; }

    const newEntry: Omit<JournalEntry, 'id'> = {
      date: new Date().toLocaleDateString('pt-AO'),
      description,
      lines: lines.filter(l => l.amount && l.amount > 0) as JournalEntryLine[],
    };

    let wasCorrect = true;
    const errors: string[] = [];

    if (isPracticeMode && currentScenarioSolution) {
      const solutionLines = currentScenarioSolution.lines;

      solutionLines.forEach(solLine => {
        const matchingLine = newEntry.lines.find(l => l.accountId === solLine.accountId && l.type === solLine.type);
        if (!matchingLine) {
          errors.push(`Conta ${solLine.accountId} (${solLine.type}) ausente ou incorreta.`);
        } else if (Math.abs(matchingLine.amount - solLine.amount) > 0.01) {
          errors.push(`Valor incorreto na conta ${solLine.accountId} (${solLine.type}). Esperado: ${solLine.amount}, Encontrado: ${matchingLine.amount}`);
        }
      });

      if (errors.length > 0) {
        wasCorrect = false;
        setLineErrors(errors); // Highlight lines visually
      } else {
        addNotification('Lançamento correto! Excelente trabalho.', 'success');
      }
    }

    const submissionSuccessful = onAddEntry(newEntry, wasCorrect);

    if (submissionSuccessful) {
      setDescription('');
      setLines([{ type: 'debit', amount: 0 }, { type: 'credit', amount: 0 }]);
      setLineErrors([]);
    }
  };

  const getLineError = (line: Partial<JournalEntryLine>): string | null => {
    if (!isPracticeMode) return null;
    const found = lineErrors.find(err => line.accountId && err.includes(line.accountId));
    return found || null;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Novo Lançamento</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Descrição</label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            required
          />
        </div>

        <div className="space-y-2">
          {lines.map((line, index) => {
            const lineError = getLineError(line);
            return (
              <div key={index} className={`grid grid-cols-1 md:grid-cols-12 gap-2 items-center ${lineError ? 'bg-red-50 border border-red-300 rounded-md p-1' : ''}`}>
                <div className="col-span-12 md:col-span-6">
                  <select
                    value={line.accountId || ''}
                    onChange={e => handleLineChange(index, 'accountId', e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md bg-white"
                  >
                    <option value="" disabled>Selecione uma conta</option>
                    {accounts.map(acc => <option key={acc.id} value={acc.id}>{acc.id} - {acc.name}</option>)}
                  </select>
                </div>

                <div className="col-span-12 md:col-span-2 text-center">
                  <button type="button" onClick={() => handleLineChange(index, 'type', line.type === 'debit' ? 'credit' : 'debit')} className={`w-full md:w-auto px-2 py-1 text-xs font-bold rounded-full ${line.type === 'debit' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                    {line.type === 'debit' ? 'Débito' : 'Crédito'}
                  </button>
                </div>

                <div className="col-span-10 md:col-span-3">
                  <input
                    type="number"
                    value={line.amount || ''}
                    onChange={e => handleLineChange(index, 'amount', parseFloat(e.target.value))}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-right"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div className="col-span-2 md:col-span-1 text-right">
                  {lines.length > 2 && (
                    <button type="button" onClick={() => removeLine(index)} className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>
                    </button>
                  )}
                </div>

                {lineError && (
                  <div className="col-span-12 text-sm text-red-600 font-medium">{lineError}</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-between items-center pt-2">
          <button type="button" onClick={addLine} className="text-sm font-medium text-primary-600 hover:text-primary-800">+ Adicionar Linha</button>
          <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700">Registar Lançamento</button>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-200 flex justify-end items-center space-x-4 text-sm flex-wrap">
          <div className="text-right">
            <span className="text-gray-500">Total Débito:</span>
            <span className={`font-mono font-bold ml-2 ${!isBalanced && totalDebit > 0 ? 'text-red-600' : 'text-gray-800'}`}>
              {formatCurrency(totalDebit)}
            </span>
          </div>
          <div className="text-right">
            <span className="text-gray-500">Total Crédito:</span>
            <span className={`font-mono font-bold ml-2 ${!isBalanced && totalCredit > 0 ? 'text-red-600' : 'text-gray-800'}`}>
              {formatCurrency(totalCredit)}
            </span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default JournalEntryForm;
