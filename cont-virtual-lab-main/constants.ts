import type { Account, Scenario } from './types';

export const INITIAL_CHART_OF_ACCOUNTS: Account[] = [
  // Assets
  { id: '111', name: 'Caixa', type: 'Asset', balance: 0 },
  { id: '112', name: 'Depósitos à Ordem', type: 'Asset', balance: 0 },
  { id: '121', name: 'Clientes', type: 'Asset', balance: 0 },
  { id: '131', name: 'Mercadorias', type: 'Asset', balance: 0 },
  { id: '141', name: 'Equipamento de Escritório', type: 'Asset', balance: 0 },
  
  // Liabilities
  { id: '211', name: 'Fornecedores', type: 'Liability', balance: 0 },
  { id: '221', name: 'Empréstimos Bancários', type: 'Liability', balance: 0 },
  { id: '241', name: 'Estado - IVA Liquidado', type: 'Liability', balance: 0 },
  { id: '242', name: 'Estado - IRT a Pagar', type: 'Liability', balance: 0 },
  { id: '243', name: 'Estado - Segurança Social a Pagar', type: 'Liability', balance: 0 },
  { id: '251', name: 'Pessoal - Ordenados a Pagar', type: 'Liability', balance: 0 },
  
  // Equity
  { id: '311', name: 'Capital Social', type: 'Equity', balance: 0 },
  { id: '321', name: 'Resultados Transitados', type: 'Equity', balance: 0 },
  
  // Revenue
  { id: '411', name: 'Venda de Mercadorias', type: 'Revenue', balance: 0 },
  { id: '421', name: 'Prestação de Serviços', type: 'Revenue', balance: 0 },

  // Expenses
  { id: '511', name: 'Custo das Mercadorias Vendidas', type: 'Expense', balance: 0 },
  { id: '521', name: 'Salários', type: 'Expense', balance: 0 },
  { id: '522', name: 'Renda do Escritório', type: 'Expense', balance: 0 },
  { id: '523', name: 'Eletricidade e Água', type: 'Expense', balance: 0 },
  { id: '524', name: 'Encargos sobre Remunerações', type: 'Expense', balance: 0 },
  { id: '525', name: 'Subsídio de Férias e Natal', type: 'Expense', balance: 0 },
];

export const SCENARIOS: Scenario[] = [
    {
        id: 1,
        title: 'Constituição da Empresa',
        description: {
            technical: 'Os sócios realizam o capital social no valor de 1.000.000 AOA, depositado na conta bancária da empresa.',
            simple: 'Os donos da empresa colocaram 1.000.000 AOA no banco para começar o negócio.',
        },
        activities: 'all',
    },
    {
        id: 2,
        title: 'Compra de Mercadoria a Crédito',
        description: {
            technical: 'Aquisição de mercadorias para revenda no valor de 200.000 AOA a crédito ao fornecedor "Distribuidora Nacional".',
            simple: 'A empresa comprou 200.000 AOA em produtos para vender, mas vai pagar ao fornecedor mais tarde.',
        },
        activities: ['Comércio'],
    },
    {
        id: 3,
        title: 'Venda de Mercadoria a Pronto Pagamento',
        description: {
            technical: 'Venda de mercadorias que custaram 50.000 AOA por 100.000 AOA (excluindo IVA). O cliente pagou por transferência bancária. O IVA é de 14%.',
            simple: 'A empresa vendeu produtos por 100.000 AOA e recebeu o dinheiro no banco. Esses produtos tinham custado 50.000 AOA. O IVA de 14% foi cobrado ao cliente.',
        },
        activities: ['Comércio'],
    },
    {
        id: 4,
        title: 'Pagamento de Renda',
        description: {
            technical: 'Pagamento da renda mensal do escritório no valor de 80.000 AOA através de transferência bancária.',
            simple: 'A empresa pagou 80.000 AOA de aluguer do escritório.',
        },
        activities: 'all',
    },
    {
        id: 5,
        title: 'Prestação de Serviço a Crédito',
        description: {
            technical: 'Prestação de serviços de consultoria ao cliente "Global Services" no valor de 150.000 AOA (excluindo IVA). O pagamento será efetuado em 30 dias. O IVA é de 14%.',
            simple: 'A empresa fez um trabalho de consultoria por 150.000 AOA para um cliente, que vai pagar daqui a um mês. O IVA de 14% foi faturado.',
        },
        activities: ['Serviços'],
    },
     {
        id: 6,
        title: 'Pagamento a Fornecedor',
        description: {
            technical: 'Liquidação da dívida de 200.000 AOA ao fornecedor "Distribuidora Nacional" por transferência bancária.',
            simple: 'A empresa pagou a dívida de 200.000 AOA que tinha com o fornecedor.',
        },
        activities: ['Comércio'],
    },
];
