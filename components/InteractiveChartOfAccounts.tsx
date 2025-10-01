import React, { useState, useMemo, useRef, useEffect } from 'react';
// FIX: Corrected import path for chartOfAccountsData
import { ACCOUNT_DEFINITIONS } from '../chartOfAccountsData';
// FIX: Corrected import path for types
import type { AccountDefinition, AccountType } from '../types';

const getTypeDescription = (id: string): { type: AccountType; description: string } => {
    const firstDigit = id.charAt(0);
    switch(firstDigit) {
        case '1': return { type: 'Asset', description: 'Ativo: Recursos controlados pela empresa dos quais se esperam benefícios futuros.' };
        case '2': return { type: 'Liability', description: 'Passivo: Obrigações presentes da empresa que resultarão numa saída de recursos.' };
        case '3': return { type: 'Equity', description: 'Capital Próprio: O interesse residual nos ativos da empresa após dedução de todos os passivos.' };
        case '4': return { type: 'Revenue', description: 'Rendimentos: Aumentos nos benefícios económicos durante o período, sob a forma de entradas de ativos.' };
        case '5': return { type: 'Expense', description: 'Gastos: Diminuições nos benefícios económicos durante o período, sob a forma de saídas de ativos.' };
        default: return { type: 'Asset', description: 'Tipo de conta desconhecido' };
    }
};

const InteractiveChartOfAccounts: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<AccountDefinition | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const definitionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFocused && selectedAccount && definitionRef.current) {
        definitionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [selectedAccount, isFocused]);

  const handleSelectAccount = (acc: AccountDefinition) => {
    setSelectedAccount(acc);
    setSearchTerm(acc.name);
    setIsFocused(true);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setIsFocused(false);
    if (e.target.value === '') {
        setSelectedAccount(null);
    }
  };

  const filteredAccounts = useMemo(() => {
    if (isFocused && selectedAccount) {
        return [selectedAccount];
    }
    if (searchTerm === '') {
        return ACCOUNT_DEFINITIONS;
    }
    return ACCOUNT_DEFINITIONS.filter(
        acc =>
        acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        acc.id.includes(searchTerm)
    );
  }, [searchTerm, selectedAccount, isFocused]);

  return (
    <div>
      <h3 className="text-lg font-medium mb-4 text-gray-800">Plano de Contas Interativo</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <input
            type="text"
            placeholder="Pesquisar por nome ou código..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 mb-4"
          />
          <div className="border rounded-md bg-white max-h-[450px] overflow-y-auto transition-all duration-300">
            {filteredAccounts.map(acc => (
              <button
                key={acc.id}
                onClick={() => handleSelectAccount(acc)}
                className={`w-full text-left p-2.5 border-b last:border-b-0 text-sm transition-colors ${
                  selectedAccount?.id === acc.id
                    ? 'bg-primary-600 text-white'
                    : 'hover:bg-gray-100'
                }`}
              >
                <span className="font-bold">{acc.id}</span> - {acc.name}
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-2" ref={definitionRef}>
          {selectedAccount ? (
            <div className="bg-white p-6 rounded-lg shadow-md border h-full">
              <h4 className="text-xl font-bold text-gray-800">{selectedAccount.id} - {selectedAccount.name}</h4>
              <div className="mt-2">
                <p className="font-semibold text-sm text-primary-700">{getTypeDescription(selectedAccount.id).type}</p>
                <p className="text-xs text-gray-500">{getTypeDescription(selectedAccount.id).description}</p>
              </div>
              <div className="mt-6">
                <p className="font-semibold text-gray-700">Explicação Técnica</p>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{selectedAccount.technical}</p>
              </div>
              <div className="mt-6">
                <p className="font-semibold text-gray-700">Explicação Simples</p>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{selectedAccount.simple}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full bg-gray-50 rounded-lg border">
              <p className="text-gray-500">Selecione uma conta à esquerda para ver os detalhes.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InteractiveChartOfAccounts;