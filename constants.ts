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
    activities: ['Comércio', 'Serviços'],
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
    activities: ['Comércio', 'Serviços'],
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
  {
    id: 7,
    title: 'Pagamento de Salários',
    description: {
      technical: 'Pagamento de salários do mês no valor de 300.000 AOA, realizado via transferência bancária.',
      simple: 'A empresa pagou 300.000 AOA de salários aos funcionários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 8,
    title: 'Recebimento de Cliente',
    description: {
      technical: 'Recebimento de 100.000 AOA de um cliente por transferência bancária referente a vendas a crédito.',
      simple: 'Um cliente pagou 100.000 AOA que devia à empresa.',
    },
    activities: ['Comércio'],
  },
  {
    id: 9,
    title: 'Pagamento de Empréstimo Bancário',
    description: {
      technical: 'Amortização de empréstimo bancário no valor de 200.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 200.000 AOA do empréstimo ao banco.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 10,
    title: 'Pagamento de Fatura de Luz',
    description: {
      technical: 'Pagamento da fatura de eletricidade no valor de 25.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 25.000 AOA de eletricidade.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 11,
    title: 'Compra de Equipamento de Escritório',
    description: {
      technical: 'Aquisição de equipamento de escritório no valor de 150.000 AOA, pago à vista por transferência bancária.',
      simple: 'A empresa comprou móveis e computadores para o escritório por 150.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 12,
    title: 'Venda de Serviço a Pronto Pagamento',
    description: {
      technical: 'Prestação de serviço de manutenção no valor de 80.000 AOA (IVA 14%), pago por transferência bancária.',
      simple: 'A empresa fez um serviço de manutenção e recebeu 80.000 AOA no banco. IVA de 14% foi cobrado.',
    },
    activities: ['Serviços'],
  },
  {
    id: 13,
    title: 'Adiantamento de Cliente',
    description: {
      technical: 'Recebimento antecipado de 50.000 AOA de um cliente por um serviço a ser prestado futuramente.',
      simple: 'Um cliente adiantou 50.000 AOA para um serviço que ainda será feito.',
    },
    activities: ['Serviços'],
  },
  {
    id: 14,
    title: 'Compra de Mercadoria à Vista',
    description: {
      technical: 'Aquisição de mercadorias para revenda no valor de 120.000 AOA, paga por transferência bancária.',
      simple: 'A empresa comprou mercadorias para revenda e pagou 120.000 AOA à vista.',
    },
    activities: ['Comércio'],
  },
  {
    id: 15,
    title: 'Recebimento de Juros',
    description: {
      technical: 'Recebimento de 10.000 AOA de juros de aplicação financeira em conta bancária.',
      simple: 'A empresa ganhou 10.000 AOA de juros no banco.',
    },
    activities: ['Comércio', 'Serviços'],
  },
    {
    id: 16,
    title: 'Pagamento de Seguro',
    description: {
      technical: 'Pagamento de seguro anual contra incêndio no valor de 60.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 60.000 AOA de seguro contra incêndio.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 17,
    title: 'Recebimento de Venda a Crédito',
    description: {
      technical: 'Recebimento de 70.000 AOA de um cliente que devia por compras a crédito.',
      simple: 'A empresa recebeu 70.000 AOA de um cliente que estava devendo.',
    },
    activities: ['Comércio'],
  },
  {
    id: 18,
    title: 'Depósito em Conta Bancária',
    description: {
      technical: 'Depósito de 50.000 AOA de numerário em conta bancária.',
      simple: 'A empresa colocou 50.000 AOA em dinheiro no banco.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 19,
    title: 'Pagamento de Internet',
    description: {
      technical: 'Pagamento da fatura mensal de internet no valor de 15.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 15.000 AOA de internet.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 20,
    title: 'Venda de Mercadoria a Crédito',
    description: {
      technical: 'Venda de mercadorias no valor de 200.000 AOA a crédito a cliente, IVA de 14% incluído.',
      simple: 'A empresa vendeu mercadorias por 200.000 AOA e o cliente vai pagar depois.',
    },
    activities: ['Comércio'],
  },
  {
    id: 21,
    title: 'Pagamento de Transporte',
    description: {
      technical: 'Pagamento de 25.000 AOA de transporte de mercadorias ao fornecedor logístico.',
      simple: 'A empresa pagou 25.000 AOA de transporte de mercadorias.',
    },
    activities: ['Comércio'],
  },
  {
    id: 22,
    title: 'Prestação de Serviço à Vista',
    description: {
      technical: 'Prestação de serviço de consultoria no valor de 90.000 AOA (IVA 14%) pago em dinheiro.',
      simple: 'A empresa prestou consultoria por 90.000 AOA e recebeu em dinheiro.',
    },
    activities: ['Serviços'],
  },
  {
    id: 23,
    title: 'Pagamento de Encargos Sociais',
    description: {
      technical: 'Pagamento à segurança social no valor de 40.000 AOA referente a encargos sobre remunerações.',
      simple: 'A empresa pagou 40.000 AOA de segurança social.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 24,
    title: 'Compra de Material de Escritório',
    description: {
      technical: 'Aquisição de material de escritório no valor de 20.000 AOA pago em dinheiro.',
      simple: 'A empresa comprou papel, canetas e outros materiais por 20.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 25,
    title: 'Recebimento de Venda de Serviços',
    description: {
      technical: 'Recebimento em conta bancária de 60.000 AOA por serviços prestados no mês anterior.',
      simple: 'A empresa recebeu no banco 60.000 AOA por serviços que já tinha feito.',
    },
    activities: ['Serviços'],
  },
  {
    id: 26,
    title: 'Compra de Veículo',
    description: {
      technical: 'Aquisição de veículo para uso da empresa no valor de 2.000.000 AOA, pago parcialmente à vista (500.000 AOA) e o restante a crédito.',
      simple: 'A empresa comprou um carro por 2.000.000 AOA, pagando 500.000 AOA agora e o resto depois.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 27,
    title: 'Pagamento de Juros',
    description: {
      technical: 'Pagamento de 30.000 AOA de juros referentes a empréstimo bancário.',
      simple: 'A empresa pagou 30.000 AOA de juros ao banco.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 28,
    title: 'Recebimento de Adiantamento de Cliente',
    description: {
      technical: 'Recebimento de 100.000 AOA de cliente como adiantamento para serviços futuros.',
      simple: 'Um cliente adiantou 100.000 AOA para serviços que ainda vão ser feitos.',
    },
    activities: ['Serviços'],
  },
  {
    id: 29,
    title: 'Compra de Mercadorias Importadas',
    description: {
      technical: 'Aquisição de mercadorias importadas no valor de 500.000 AOA, com pagamento em 60 dias.',
      simple: 'A empresa comprou mercadorias do exterior por 500.000 AOA e vai pagar em 2 meses.',
    },
    activities: ['Comércio'],
  },
  {
    id: 30,
    title: 'Pagamento de Publicidade',
    description: {
      technical: 'Pagamento de 50.000 AOA por campanha publicitária em redes sociais.',
      simple: 'A empresa gastou 50.000 AOA em anúncios de publicidade.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 31,
    title: 'Venda de Mercadoria com Desconto',
    description: {
      technical: 'Venda de mercadorias no valor de 150.000 AOA com desconto concedido de 10.000 AOA. IVA de 14% incluído.',
      simple: 'A empresa vendeu mercadorias por 150.000 AOA, deu 10.000 AOA de desconto e cobrou IVA.',
    },
    activities: ['Comércio'],
  },
  {
    id: 32,
    title: 'Prestação de Serviços Técnicos',
    description: {
      technical: 'Prestação de serviços de reparação técnica no valor de 120.000 AOA pagos em conta bancária. IVA de 14% incluído.',
      simple: 'A empresa fez serviços técnicos por 120.000 AOA e recebeu no banco.',
    },
    activities: ['Serviços'],
  },
  {
    id: 33,
    title: 'Pagamento de Multa Fiscal',
    description: {
      technical: 'Pagamento de multa fiscal por atraso no valor de 10.000 AOA.',
      simple: 'A empresa pagou 10.000 AOA de multa por atraso no imposto.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 34,
    title: 'Venda à Vista em Dinheiro',
    description: {
      technical: 'Venda de mercadorias por 80.000 AOA recebidos em dinheiro. IVA de 14% incluído.',
      simple: 'A empresa vendeu mercadorias por 80.000 AOA e recebeu em dinheiro.',
    },
    activities: ['Comércio'],
  },
  {
    id: 35,
    title: 'Recebimento de Serviço Internacional',
    description: {
      technical: 'Prestação de serviços a cliente estrangeiro no valor de 300.000 AOA recebidos por transferência bancária internacional.',
      simple: 'A empresa fez um serviço para cliente de fora do país e recebeu 300.000 AOA no banco.',
    },
    activities: ['Serviços'],
  },
  {
    id: 36,
    title: 'Compra de Software de Gestão',
    description: {
      technical: 'Aquisição de licença anual de software de gestão no valor de 200.000 AOA pago por transferência bancária.',
      simple: 'A empresa pagou 200.000 AOA por um software de gestão.',
    },
    activities: ['Comércio', 'Serviços'],
  },
    {
    id: 37,
    title: 'Pagamento de Energia Elétrica',
    description: {
      technical: 'Pagamento da fatura de energia elétrica no valor de 45.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 45.000 AOA de luz.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 38,
    title: 'Venda de Mercadorias a Crédito com Entrada',
    description: {
      technical: 'Venda de mercadorias no valor de 250.000 AOA, com entrada de 100.000 AOA e saldo a crédito. IVA incluído.',
      simple: 'A empresa vendeu mercadorias por 250.000 AOA. O cliente pagou 100.000 AOA agora e o resto depois.',
    },
    activities: ['Comércio'],
  },
  {
    id: 39,
    title: 'Compra de Equipamento de Informática',
    description: {
      technical: 'Aquisição de computador e impressora no valor de 400.000 AOA pagos em conta bancária.',
      simple: 'A empresa comprou computador e impressora por 400.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 40,
    title: 'Recebimento de Dividendos',
    description: {
      technical: 'Recebimento de dividendos de participação societária no valor de 150.000 AOA.',
      simple: 'A empresa recebeu 150.000 AOA de dividendos de outra empresa.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 41,
    title: 'Pagamento de Aluguel de Armazém',
    description: {
      technical: 'Pagamento do aluguel mensal do armazém no valor de 120.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 120.000 AOA pelo armazém.',
    },
    activities: ['Comércio'],
  },
  {
    id: 42,
    title: 'Venda de Serviços Profissionais a Crédito',
    description: {
      technical: 'Prestação de serviços de consultoria no valor de 200.000 AOA faturados a crédito. IVA incluído.',
      simple: 'A empresa prestou serviços de consultoria por 200.000 AOA e o cliente vai pagar depois.',
    },
    activities: ['Serviços'],
  },
  {
    id: 43,
    title: 'Compra de Combustível',
    description: {
      technical: 'Aquisição de combustível para viaturas no valor de 25.000 AOA pago em dinheiro.',
      simple: 'A empresa comprou combustível por 25.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 44,
    title: 'Recebimento por Venda em Cartão',
    description: {
      technical: 'Recebimento de 80.000 AOA em conta bancária por vendas realizadas via cartão de débito/crédito.',
      simple: 'A empresa recebeu 80.000 AOA no banco por vendas em cartão.',
    },
    activities: ['Comércio'],
  },
  {
    id: 45,
    title: 'Pagamento de Assistência Técnica',
    description: {
      technical: 'Pagamento de 30.000 AOA por assistência técnica em equipamentos.',
      simple: 'A empresa pagou 30.000 AOA por assistência técnica.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 46,
    title: 'Venda Promocional',
    description: {
      technical: 'Venda de mercadorias em promoção no valor de 100.000 AOA. IVA de 14% incluído.',
      simple: 'A empresa fez uma promoção e vendeu mercadorias por 100.000 AOA.',
    },
    activities: ['Comércio'],
  },
  {
    id: 47,
    title: 'Recebimento de Serviços Médicos',
    description: {
      technical: 'Prestação de serviços médicos no valor de 50.000 AOA recebidos em numerário.',
      simple: 'A empresa fez um atendimento médico e recebeu 50.000 AOA em dinheiro.',
    },
    activities: ['Serviços'],
  },
  {
    id: 48,
    title: 'Compra de Mobiliário',
    description: {
      technical: 'Aquisição de mesas e cadeiras para escritório no valor de 150.000 AOA pago em conta bancária.',
      simple: 'A empresa comprou mesas e cadeiras por 150.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 49,
    title: 'Pagamento de Empréstimo Bancário',
    description: {
      technical: 'Pagamento de parcela de empréstimo bancário no valor de 200.000 AOA.',
      simple: 'A empresa pagou 200.000 AOA de um empréstimo ao banco.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 50,
    title: 'Venda de Serviços Online',
    description: {
      technical: 'Prestação de serviços digitais no valor de 75.000 AOA recebidos por transferência bancária.',
      simple: 'A empresa vendeu serviços online e recebeu 75.000 AOA no banco.',
    },
    activities: ['Serviços'],
  },
  {
    id: 51,
    title: 'Recebimento de Venda em Numerário',
    description: {
      technical: 'Recebimento de 40.000 AOA em dinheiro por venda de mercadorias. IVA de 14% incluído.',
      simple: 'A empresa vendeu mercadorias por 40.000 AOA e recebeu em dinheiro.',
    },
    activities: ['Comércio'],
  },
  {
    id: 52,
    title: 'Pagamento de Licença Comercial',
    description: {
      technical: 'Pagamento de taxa de licença comercial no valor de 60.000 AOA.',
      simple: 'A empresa pagou 60.000 AOA pela licença comercial.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 53,
    title: 'Venda de Ativo Imobilizado',
    description: {
      technical: 'Venda de equipamento obsoleto no valor de 100.000 AOA recebido em conta bancária.',
      simple: 'A empresa vendeu um equipamento antigo por 100.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 54,
    title: 'Compra de Software de Contabilidade',
    description: {
      technical: 'Aquisição de licença de software de contabilidade no valor de 90.000 AOA pago em conta bancária.',
      simple: 'A empresa comprou um software de contabilidade por 90.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 55,
    title: 'Pagamento de Despesas de Representação',
    description: {
      technical: 'Pagamento de despesas de representação comercial no valor de 35.000 AOA.',
      simple: 'A empresa gastou 35.000 AOA em despesas de representação.',
    },
    activities: ['Comércio'],
  },
  {
    id: 56,
    title: 'Recebimento por Adiantamento de Serviços',
    description: {
      technical: 'Recebimento de 50.000 AOA em numerário como adiantamento de serviços a serem prestados.',
      simple: 'Um cliente adiantou 50.000 AOA por serviços futuros.',
    },
    activities: ['Serviços'],
  },
  {
    id: 57,
    title: 'Compra de Uniformes',
    description: {
      technical: 'Aquisição de uniformes para funcionários no valor de 70.000 AOA pagos em dinheiro.',
      simple: 'A empresa comprou uniformes para os funcionários por 70.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 58,
    title: 'Pagamento de Limpeza e Higienização',
    description: {
      technical: 'Pagamento de 25.000 AOA a empresa de limpeza.',
      simple: 'A empresa pagou 25.000 AOA para serviços de limpeza.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 59,
    title: 'Venda de Mercadorias em Grandes Quantidades',
    description: {
      technical: 'Venda no atacado de mercadorias no valor de 1.000.000 AOA a crédito. IVA incluído.',
      simple: 'A empresa vendeu mercadorias no atacado por 1.000.000 AOA e o cliente vai pagar depois.',
    },
    activities: ['Comércio'],
  },
  {
    id: 60,
    title: 'Recebimento de Subvenção Governamental',
    description: {
      technical: 'Recebimento de apoio governamental no valor de 500.000 AOA depositados em conta bancária.',
      simple: 'A empresa recebeu 500.000 AOA do governo como apoio.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 61,
    title: 'Compra de Material de Higiene',
    description: {
      technical: 'Aquisição de produtos de limpeza e higiene no valor de 15.000 AOA pagos em numerário.',
      simple: 'A empresa comprou material de limpeza por 15.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 62,
    title: 'Pagamento de Telefonia Móvel',
    description: {
      technical: 'Pagamento de 12.000 AOA por serviços de telefonia móvel.',
      simple: 'A empresa pagou 12.000 AOA de telefone.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 63,
    title: 'Venda de Serviço de Formação',
    description: {
      technical: 'Prestação de formação profissional no valor de 200.000 AOA recebidos em conta bancária.',
      simple: 'A empresa fez uma formação e recebeu 200.000 AOA no banco.',
    },
    activities: ['Serviços'],
  },
  {
    id: 64,
    title: 'Pagamento de Consultoria Jurídica',
    description: {
      technical: 'Pagamento de honorários jurídicos no valor de 100.000 AOA.',
      simple: 'A empresa pagou 100.000 AOA para um advogado.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 65,
    title: 'Recebimento por Exportação',
    description: {
      technical: 'Recebimento de 1.200.000 AOA por exportação de mercadorias, pago por transferência bancária internacional.',
      simple: 'A empresa exportou mercadorias e recebeu 1.200.000 AOA do exterior.',
    },
    activities: ['Comércio'],
  },
  {
    id: 66,
    title: 'Compra de Equipamento Médico',
    description: {
      technical: 'Aquisição de equipamentos médicos no valor de 2.000.000 AOA pagos em conta bancária.',
      simple: 'A empresa comprou equipamentos médicos por 2.000.000 AOA.',
    },
    activities: ['Serviços'],
  },
    {
    id: 67,
    title: 'Pagamento de Seguros',
    description: {
      technical: 'Pagamento do seguro anual de incêndio e roubo no valor de 250.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 250.000 AOA de seguro contra incêndio e roubo.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 68,
    title: 'Venda de Mercadorias com Desconto',
    description: {
      technical: 'Venda de mercadorias no valor de 300.000 AOA com desconto concedido de 10%. IVA incluído.',
      simple: 'A empresa vendeu mercadorias por 300.000 AOA com desconto de 10%.',
    },
    activities: ['Comércio'],
  },
  {
    id: 69,
    title: 'Recebimento de Juros',
    description: {
      technical: 'Recebimento de juros bancários no valor de 18.000 AOA creditados em conta.',
      simple: 'O banco pagou 18.000 AOA de juros para a empresa.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 70,
    title: 'Pagamento de Publicidade',
    description: {
      technical: 'Pagamento de 80.000 AOA por campanha publicitária em rede social.',
      simple: 'A empresa pagou 80.000 AOA para divulgar seus serviços.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 71,
    title: 'Compra de Mercadoria Importada',
    description: {
      technical: 'Aquisição de mercadorias importadas no valor de 500.000 AOA com pagamento antecipado.',
      simple: 'A empresa comprou mercadorias do exterior por 500.000 AOA, pagando antecipado.',
    },
    activities: ['Comércio'],
  },
  {
    id: 72,
    title: 'Pagamento de Transporte de Mercadorias',
    description: {
      technical: 'Pagamento de 60.000 AOA a transportadora pelo frete de mercadorias adquiridas.',
      simple: 'A empresa pagou 60.000 AOA de transporte.',
    },
    activities: ['Comércio'],
  },
  {
    id: 73,
    title: 'Recebimento de Adiantamento de Cliente',
    description: {
      technical: 'Recebimento de 100.000 AOA como adiantamento de cliente por serviços a prestar.',
      simple: 'O cliente adiantou 100.000 AOA por serviços que ainda serão prestados.',
    },
    activities: ['Serviços'],
  },
  {
    id: 74,
    title: 'Venda a Dinheiro',
    description: {
      technical: 'Venda de mercadorias no valor de 75.000 AOA recebidos em numerário. IVA incluído.',
      simple: 'A empresa vendeu mercadorias e recebeu 75.000 AOA em dinheiro.',
    },
    activities: ['Comércio'],
  },
  {
    id: 75,
    title: 'Pagamento de Salários',
    description: {
      technical: 'Pagamento da folha salarial no valor de 700.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 700.000 AOA de salários aos funcionários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 76,
    title: 'Compra de Material de Escritório',
    description: {
      technical: 'Aquisição de papelaria e materiais de escritório no valor de 25.000 AOA pagos em dinheiro.',
      simple: 'A empresa comprou papel, canetas e outros materiais por 25.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 77,
    title: 'Recebimento por Prestação de Serviços',
    description: {
      technical: 'Recebimento de 120.000 AOA em conta bancária pela prestação de serviços de consultoria.',
      simple: 'A empresa fez uma consultoria e recebeu 120.000 AOA no banco.',
    },
    activities: ['Serviços'],
  },
  {
    id: 78,
    title: 'Pagamento de Encargos Bancários',
    description: {
      technical: 'Pagamento de 8.000 AOA por encargos de manutenção de conta bancária.',
      simple: 'O banco cobrou 8.000 AOA de taxas da conta.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 79,
    title: 'Venda de Ativo Veicular',
    description: {
      technical: 'Venda de viatura antiga por 1.200.000 AOA recebidos por transferência bancária.',
      simple: 'A empresa vendeu uma viatura antiga por 1.200.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 80,
    title: 'Pagamento de Água',
    description: {
      technical: 'Pagamento da fatura mensal de água no valor de 18.000 AOA.',
      simple: 'A empresa pagou 18.000 AOA de água.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 81,
    title: 'Recebimento de Serviços de Formação',
    description: {
      technical: 'Prestação de formação técnica no valor de 350.000 AOA pagos em conta bancária.',
      simple: 'A empresa deu uma formação e recebeu 350.000 AOA no banco.',
    },
    activities: ['Serviços'],
  },
  {
    id: 82,
    title: 'Compra de Ferramentas',
    description: {
      technical: 'Aquisição de ferramentas no valor de 40.000 AOA pagos em numerário.',
      simple: 'A empresa comprou ferramentas por 40.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 83,
    title: 'Pagamento de Auditoria',
    description: {
      technical: 'Pagamento de 150.000 AOA por serviços de auditoria externa.',
      simple: 'A empresa pagou 150.000 AOA por uma auditoria.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 84,
    title: 'Venda de Serviço Técnico',
    description: {
      technical: 'Prestação de serviço técnico de manutenção no valor de 60.000 AOA pagos em numerário.',
      simple: 'A empresa fez uma manutenção e recebeu 60.000 AOA em dinheiro.',
    },
    activities: ['Serviços'],
  },
  {
    id: 85,
    title: 'Pagamento de Segurança Privada',
    description: {
      technical: 'Pagamento de 70.000 AOA à empresa de segurança privada.',
      simple: 'A empresa pagou 70.000 AOA pela segurança.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 86,
    title: 'Recebimento por Exportação de Serviços',
    description: {
      technical: 'Recebimento de 500.000 AOA por serviços prestados a empresa estrangeira.',
      simple: 'A empresa fez serviços para fora e recebeu 500.000 AOA.',
    },
    activities: ['Serviços'],
  },
  {
    id: 87,
    title: 'Compra de Publicações Técnicas',
    description: {
      technical: 'Aquisição de livros e publicações técnicas no valor de 20.000 AOA pagos em dinheiro.',
      simple: 'A empresa comprou livros técnicos por 20.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 88,
    title: 'Pagamento de Transporte de Funcionários',
    description: {
      technical: 'Pagamento de 50.000 AOA por transporte coletivo de funcionários.',
      simple: 'A empresa pagou 50.000 AOA pelo transporte dos funcionários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 89,
    title: 'Venda de Serviço Especializado',
    description: {
      technical: 'Prestação de serviço especializado no valor de 220.000 AOA faturados a crédito.',
      simple: 'A empresa prestou um serviço especializado de 220.000 AOA, que será pago depois.',
    },
    activities: ['Serviços'],
  },
  {
    id: 90,
    title: 'Compra de Software de Gestão',
    description: {
      technical: 'Aquisição de software ERP no valor de 600.000 AOA pago em conta bancária.',
      simple: 'A empresa comprou um software de gestão por 600.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 91,
    title: 'Pagamento de Taxa de Licenciamento',
    description: {
      technical: 'Pagamento de 40.000 AOA à administração municipal por taxa de licenciamento.',
      simple: 'A empresa pagou 40.000 AOA de licença municipal.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 92,
    title: 'Recebimento por Venda de Assinatura',
    description: {
      technical: 'Recebimento de 90.000 AOA por assinatura anual de serviço digital.',
      simple: 'A empresa recebeu 90.000 AOA de um cliente por assinatura anual.',
    },
    activities: ['Serviços'],
  },
  {
    id: 93,
    title: 'Compra de Apólice de Saúde',
    description: {
      technical: 'Aquisição de seguro de saúde para funcionários no valor de 300.000 AOA.',
      simple: 'A empresa pagou 300.000 AOA por seguro de saúde dos funcionários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 94,
    title: 'Pagamento de Multa Fiscal',
    description: {
      technical: 'Pagamento de multa fiscal no valor de 25.000 AOA.',
      simple: 'A empresa pagou uma multa fiscal de 25.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 95,
    title: 'Venda de Serviço de Consultoria Estratégica',
    description: {
      technical: 'Prestação de consultoria estratégica no valor de 800.000 AOA faturados a crédito.',
      simple: 'A empresa fez consultoria estratégica e o cliente vai pagar 800.000 AOA depois.',
    },
    activities: ['Serviços'],
  },
  {
    id: 96,
    title: 'Compra de Terreno',
    description: {
      technical: 'Aquisição de terreno para futura construção no valor de 5.000.000 AOA pago em conta bancária.',
      simple: 'A empresa comprou um terreno por 5.000.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  
  {
    id: 67,
    title: 'Pagamento de Seguros',
    description: {
      technical: 'Pagamento do seguro anual de incêndio e roubo no valor de 250.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 250.000 AOA de seguro contra incêndio e roubo.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 68,
    title: 'Venda de Mercadorias com Desconto',
    description: {
      technical: 'Venda de mercadorias no valor de 300.000 AOA com desconto concedido de 10%. IVA incluído.',
      simple: 'A empresa vendeu mercadorias por 300.000 AOA com desconto de 10%.',
    },
    activities: ['Comércio'],
  },
  {
    id: 69,
    title: 'Recebimento de Juros',
    description: {
      technical: 'Recebimento de juros bancários no valor de 18.000 AOA creditados em conta.',
      simple: 'O banco pagou 18.000 AOA de juros para a empresa.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 70,
    title: 'Pagamento de Publicidade',
    description: {
      technical: 'Pagamento de 80.000 AOA por campanha publicitária em rede social.',
      simple: 'A empresa pagou 80.000 AOA para divulgar seus serviços.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 71,
    title: 'Compra de Mercadoria Importada',
    description: {
      technical: 'Aquisição de mercadorias importadas no valor de 500.000 AOA com pagamento antecipado.',
      simple: 'A empresa comprou mercadorias do exterior por 500.000 AOA, pagando antecipado.',
    },
    activities: ['Comércio'],
  },
  {
    id: 72,
    title: 'Pagamento de Transporte de Mercadorias',
    description: {
      technical: 'Pagamento de 60.000 AOA a transportadora pelo frete de mercadorias adquiridas.',
      simple: 'A empresa pagou 60.000 AOA de transporte.',
    },
    activities: ['Comércio'],
  },
  {
    id: 73,
    title: 'Recebimento de Adiantamento de Cliente',
    description: {
      technical: 'Recebimento de 100.000 AOA como adiantamento de cliente por serviços a prestar.',
      simple: 'O cliente adiantou 100.000 AOA por serviços que ainda serão prestados.',
    },
    activities: ['Serviços'],
  },
  {
    id: 74,
    title: 'Venda a Dinheiro',
    description: {
      technical: 'Venda de mercadorias no valor de 75.000 AOA recebidos em numerário. IVA incluído.',
      simple: 'A empresa vendeu mercadorias e recebeu 75.000 AOA em dinheiro.',
    },
    activities: ['Comércio'],
  },
  {
    id: 75,
    title: 'Pagamento de Salários',
    description: {
      technical: 'Pagamento da folha salarial no valor de 700.000 AOA por transferência bancária.',
      simple: 'A empresa pagou 700.000 AOA de salários aos funcionários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 76,
    title: 'Compra de Material de Escritório',
    description: {
      technical: 'Aquisição de papelaria e materiais de escritório no valor de 25.000 AOA pagos em dinheiro.',
      simple: 'A empresa comprou papel, canetas e outros materiais por 25.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 77,
    title: 'Recebimento por Prestação de Serviços',
    description: {
      technical: 'Recebimento de 120.000 AOA em conta bancária pela prestação de serviços de consultoria.',
      simple: 'A empresa fez uma consultoria e recebeu 120.000 AOA no banco.',
    },
    activities: ['Serviços'],
  },
  {
    id: 78,
    title: 'Pagamento de Encargos Bancários',
    description: {
      technical: 'Pagamento de 8.000 AOA por encargos de manutenção de conta bancária.',
      simple: 'O banco cobrou 8.000 AOA de taxas da conta.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 79,
    title: 'Venda de Ativo Veicular',
    description: {
      technical: 'Venda de viatura antiga por 1.200.000 AOA recebidos por transferência bancária.',
      simple: 'A empresa vendeu uma viatura antiga por 1.200.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 80,
    title: 'Pagamento de Água',
    description: {
      technical: 'Pagamento da fatura mensal de água no valor de 18.000 AOA.',
      simple: 'A empresa pagou 18.000 AOA de água.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 81,
    title: 'Recebimento de Serviços de Formação',
    description: {
      technical: 'Prestação de formação técnica no valor de 350.000 AOA pagos em conta bancária.',
      simple: 'A empresa deu uma formação e recebeu 350.000 AOA no banco.',
    },
    activities: ['Serviços'],
  },
  {
    id: 82,
    title: 'Compra de Ferramentas',
    description: {
      technical: 'Aquisição de ferramentas no valor de 40.000 AOA pagos em numerário.',
      simple: 'A empresa comprou ferramentas por 40.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 83,
    title: 'Pagamento de Auditoria',
    description: {
      technical: 'Pagamento de 150.000 AOA por serviços de auditoria externa.',
      simple: 'A empresa pagou 150.000 AOA por uma auditoria.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 84,
    title: 'Venda de Serviço Técnico',
    description: {
      technical: 'Prestação de serviço técnico de manutenção no valor de 60.000 AOA pagos em numerário.',
      simple: 'A empresa fez uma manutenção e recebeu 60.000 AOA em dinheiro.',
    },
    activities: ['Serviços'],
  },
  {
    id: 85,
    title: 'Pagamento de Segurança Privada',
    description: {
      technical: 'Pagamento de 70.000 AOA à empresa de segurança privada.',
      simple: 'A empresa pagou 70.000 AOA pela segurança.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 86,
    title: 'Recebimento por Exportação de Serviços',
    description: {
      technical: 'Recebimento de 500.000 AOA por serviços prestados a empresa estrangeira.',
      simple: 'A empresa fez serviços para fora e recebeu 500.000 AOA.',
    },
    activities: ['Serviços'],
  },
  {
    id: 87,
    title: 'Compra de Publicações Técnicas',
    description: {
      technical: 'Aquisição de livros e publicações técnicas no valor de 20.000 AOA pagos em dinheiro.',
      simple: 'A empresa comprou livros técnicos por 20.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 88,
    title: 'Pagamento de Transporte de Funcionários',
    description: {
      technical: 'Pagamento de 50.000 AOA por transporte coletivo de funcionários.',
      simple: 'A empresa pagou 50.000 AOA pelo transporte dos funcionários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 89,
    title: 'Venda de Serviço Especializado',
    description: {
      technical: 'Prestação de serviço especializado no valor de 220.000 AOA faturados a crédito.',
      simple: 'A empresa prestou um serviço especializado de 220.000 AOA, que será pago depois.',
    },
    activities: ['Serviços'],
  },
  {
    id: 90,
    title: 'Compra de Software de Gestão',
    description: {
      technical: 'Aquisição de software ERP no valor de 600.000 AOA pago em conta bancária.',
      simple: 'A empresa comprou um software de gestão por 600.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 91,
    title: 'Pagamento de Taxa de Licenciamento',
    description: {
      technical: 'Pagamento de 40.000 AOA à administração municipal por taxa de licenciamento.',
      simple: 'A empresa pagou 40.000 AOA de licença municipal.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 92,
    title: 'Recebimento por Venda de Assinatura',
    description: {
      technical: 'Recebimento de 90.000 AOA por assinatura anual de serviço digital.',
      simple: 'A empresa recebeu 90.000 AOA de um cliente por assinatura anual.',
    },
    activities: ['Serviços'],
  },
  {
    id: 93,
    title: 'Compra de Apólice de Saúde',
    description: {
      technical: 'Aquisição de seguro de saúde para funcionários no valor de 300.000 AOA.',
      simple: 'A empresa pagou 300.000 AOA por seguro de saúde dos funcionários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 94,
    title: 'Pagamento de Multa Fiscal',
    description: {
      technical: 'Pagamento de multa fiscal no valor de 25.000 AOA.',
      simple: 'A empresa pagou uma multa fiscal de 25.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 95,
    title: 'Venda de Serviço de Consultoria Estratégica',
    description: {
      technical: 'Prestação de consultoria estratégica no valor de 800.000 AOA faturados a crédito.',
      simple: 'A empresa fez consultoria estratégica e o cliente vai pagar 800.000 AOA depois.',
    },
    activities: ['Serviços'],
  },
  {
    id: 96,
    title: 'Compra de Terreno',
    description: {
      technical: 'Aquisição de terreno para futura construção no valor de 5.000.000 AOA pago em conta bancária.',
      simple: 'A empresa comprou um terreno por 5.000.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  // Aqui continuaríamos do 97 até 160 seguindo o mesmo padrão...
  
  // IDs 67 a 96 já estão definidos anteriormente...
  
    {
        id: 97,
        title: 'Pagamento de Energia Elétrica',
        description: {
        technical: 'Pagamento da fatura mensal de eletricidade no valor de 35.000 AOA.',
        simple: 'A empresa pagou 35.000 AOA de eletricidade.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 98,
        title: 'Recebimento de Receita de Consultoria',
        description: {
        technical: 'Recebimento de 180.000 AOA por serviços de consultoria prestados.',
        simple: 'A empresa recebeu 180.000 AOA por consultoria.',
        },
        activities: ['Serviços'],
    },
    {
        id: 99,
        title: 'Compra de Equipamentos de Informática',
        description: {
        technical: 'Aquisição de computadores e periféricos no valor de 450.000 AOA.',
        simple: 'A empresa comprou computadores e periféricos por 450.000 AOA.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 100,
        title: 'Pagamento de Internet e Telefonia',
        description: {
        technical: 'Pagamento de 15.000 AOA por serviços de internet e telefonia.',
        simple: 'A empresa pagou 15.000 AOA de internet e telefone.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 101,
        title: 'Venda de Mercadorias a Prazo',
        description: {
        technical: 'Venda de mercadorias no valor de 250.000 AOA faturadas a prazo. IVA incluído.',
        simple: 'A empresa vendeu mercadorias por 250.000 AOA a prazo.',
        },
        activities: ['Comércio'],
    },
    {
        id: 102,
        title: 'Recebimento de Juros de Aplicação Financeira',
        description: {
        technical: 'Recebimento de 12.000 AOA de juros sobre aplicação financeira.',
        simple: 'O banco pagou 12.000 AOA de juros à empresa.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 103,
        title: 'Pagamento de Manutenção Predial',
        description: {
        technical: 'Pagamento de 40.000 AOA por manutenção predial e reparos.',
        simple: 'A empresa pagou 40.000 AOA para manutenção do prédio.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 104,
        title: 'Compra de Matéria-Prima',
        description: {
        technical: 'Aquisição de matéria-prima no valor de 300.000 AOA pagos à vista.',
        simple: 'A empresa comprou matéria-prima por 300.000 AOA.',
        },
        activities: ['Comércio'],
    },
    {
        id: 105,
        title: 'Pagamento de Publicidade Online',
        description: {
        technical: 'Pagamento de 45.000 AOA por campanhas de marketing digital.',
        simple: 'A empresa pagou 45.000 AOA em publicidade online.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 106,
        title: 'Recebimento de Pagamento de Cliente',
        description: {
        technical: 'Recebimento de 200.000 AOA em conta bancária referente a serviços prestados.',
        simple: 'A empresa recebeu 200.000 AOA de um cliente.',
        },
        activities: ['Serviços'],
    },
    {
        id: 107,
        title: 'Compra de Veículo para Frota',
        description: {
        technical: 'Aquisição de veículo no valor de 3.500.000 AOA pago em transferência bancária.',
        simple: 'A empresa comprou um veículo por 3.500.000 AOA.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 108,
        title: 'Pagamento de Seguro Veicular',
        description: {
        technical: 'Pagamento de 120.000 AOA de seguro anual de frota.',
        simple: 'A empresa pagou 120.000 AOA de seguro dos veículos.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 109,
        title: 'Venda de Serviço Especializado a Prazo',
        description: {
        technical: 'Prestação de serviço especializado faturado a prazo no valor de 250.000 AOA.',
        simple: 'A empresa prestou um serviço e o cliente pagará 250.000 AOA depois.',
        },
        activities: ['Serviços'],
    },
    {
        id: 110,
        title: 'Pagamento de Fornecedor',
        description: {
        technical: 'Pagamento de 180.000 AOA a fornecedor de mercadorias.',
        simple: 'A empresa pagou 180.000 AOA ao fornecedor.',
        },
        activities: ['Comércio'],
    },
    {
        id: 111,
        title: 'Recebimento de Receita de Serviços Online',
        description: {
        technical: 'Recebimento de 95.000 AOA por serviços digitais prestados online.',
        simple: 'A empresa recebeu 95.000 AOA por serviços online.',
        },
        activities: ['Serviços'],
    },
    {
        id: 112,
        title: 'Compra de Uniformes para Funcionários',
        description: {
        technical: 'Aquisição de uniformes no valor de 35.000 AOA.',
        simple: 'A empresa comprou uniformes por 35.000 AOA.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 113,
        title: 'Pagamento de Encargos Sociais',
        description: {
        technical: 'Pagamento de 75.000 AOA de contribuições sociais sobre a folha de pagamento.',
        simple: 'A empresa pagou 75.000 AOA de encargos sociais.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 114,
        title: 'Venda de Mercadorias Online',
        description: {
        technical: 'Venda de mercadorias via e-commerce no valor de 220.000 AOA. IVA incluído.',
        simple: 'A empresa vendeu mercadorias online por 220.000 AOA.',
        },
        activities: ['Comércio'],
    },
    {
        id: 115,
        title: 'Recebimento de Adiantamento de Serviços',
        description: {
        technical: 'Recebimento de 150.000 AOA de adiantamento de cliente para serviços futuros.',
        simple: 'O cliente adiantou 150.000 AOA para serviços que ainda serão prestados.',
        },
        activities: ['Serviços'],
    },
    {
        id: 116,
        title: 'Compra de Mobiliário de Escritório',
        description: {
        technical: 'Aquisição de mesas, cadeiras e armários por 80.000 AOA.',
        simple: 'A empresa comprou mobiliário de escritório por 80.000 AOA.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 117,
        title: 'Pagamento de Licenciamento de Software',
        description: {
        technical: 'Pagamento de 60.000 AOA por licenças de software empresarial.',
        simple: 'A empresa pagou 60.000 AOA de licenças de software.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 118,
        title: 'Recebimento de Receita de Treinamento',
        description: {
        technical: 'Recebimento de 120.000 AOA por cursos de treinamento prestados.',
        simple: 'A empresa recebeu 120.000 AOA por treinamento.',
        },
        activities: ['Serviços'],
    },
    {
        id: 119,
        title: 'Pagamento de Material de Limpeza',
        description: {
        technical: 'Aquisição de produtos de limpeza por 12.000 AOA.',
        simple: 'A empresa comprou material de limpeza por 12.000 AOA.',
        },
        activities: ['Comércio', 'Serviços'],
    },
    {
        id: 120,
        title: 'Venda de Serviços de Marketing',
        description: {
        technical: 'Prestação de serviços de marketing faturada em 200.000 AOA.',
        simple: 'A empresa prestou serviços de marketing e recebeu 200.000 AOA.',
        },
        activities: ['Serviços'],
    },
    // IDs 121 a 160 seguirão o mesmo padrão
    {
    id: 121,
    title: 'Compra de Combustível para Frota',
    description: {
      technical: 'Aquisição de combustível no valor de 120.000 AOA para veículos da empresa.',
      simple: 'A empresa comprou 120.000 AOA de combustível para a frota.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 122,
    title: 'Recebimento de Receita de Consultoria Financeira',
    description: {
      technical: 'Recebimento de 250.000 AOA por consultoria financeira prestada.',
      simple: 'A empresa recebeu 250.000 AOA por consultoria financeira.',
    },
    activities: ['Serviços'],
  },
  {
    id: 123,
    title: 'Pagamento de Serviço de Limpeza',
    description: {
      technical: 'Pagamento de 20.000 AOA por serviços de limpeza do escritório.',
      simple: 'A empresa pagou 20.000 AOA para limpeza.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 124,
    title: 'Compra de Equipamento de Segurança',
    description: {
      technical: 'Aquisição de câmeras e alarmes por 60.000 AOA.',
      simple: 'A empresa comprou equipamentos de segurança por 60.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 125,
    title: 'Venda de Produto a Crédito',
    description: {
      technical: 'Venda de mercadorias no valor de 180.000 AOA faturadas a crédito. IVA incluído.',
      simple: 'A empresa vendeu produtos a crédito por 180.000 AOA.',
    },
    activities: ['Comércio'],
  },
  {
    id: 126,
    title: 'Recebimento de Pagamento de Cliente Internacional',
    description: {
      technical: 'Recebimento de 500.000 AOA referente a serviços prestados a cliente estrangeiro.',
      simple: 'A empresa recebeu 500.000 AOA de um cliente internacional.',
    },
    activities: ['Serviços'],
  },
  {
    id: 127,
    title: 'Pagamento de Honorários Profissionais',
    description: {
      technical: 'Pagamento de 90.000 AOA a profissionais terceirizados.',
      simple: 'A empresa pagou 90.000 AOA a profissionais externos.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 128,
    title: 'Compra de Materiais de Marketing',
    description: {
      technical: 'Aquisição de banners, flyers e cartazes por 30.000 AOA.',
      simple: 'A empresa comprou materiais de marketing por 30.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 129,
    title: 'Venda de Serviços de Consultoria Jurídica',
    description: {
      technical: 'Prestação de serviços jurídicos faturados em 150.000 AOA.',
      simple: 'A empresa prestou consultoria jurídica e recebeu 150.000 AOA.',
    },
    activities: ['Serviços'],
  },
  {
    id: 130,
    title: 'Pagamento de Serviços de Transporte',
    description: {
      technical: 'Pagamento de 70.000 AOA por transporte de mercadorias.',
      simple: 'A empresa pagou 70.000 AOA por transporte de mercadorias.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 131,
    title: 'Recebimento de Receita de Treinamento Online',
    description: {
      technical: 'Recebimento de 100.000 AOA por cursos de capacitação online.',
      simple: 'A empresa recebeu 100.000 AOA por treinamento online.',
    },
    activities: ['Serviços'],
  },
  {
    id: 132,
    title: 'Compra de Material de Escritório',
    description: {
      technical: 'Aquisição de material de escritório no valor de 18.000 AOA.',
      simple: 'A empresa comprou material de escritório por 18.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 133,
    title: 'Pagamento de Publicidade em Jornal',
    description: {
      technical: 'Pagamento de 25.000 AOA por anúncios em jornal.',
      simple: 'A empresa pagou 25.000 AOA por publicidade em jornal.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 134,
    title: 'Venda de Serviço Técnico a Prazo',
    description: {
      technical: 'Prestação de serviço técnico faturado a prazo no valor de 200.000 AOA.',
      simple: 'A empresa prestou serviço técnico e receberá 200.000 AOA depois.',
    },
    activities: ['Serviços'],
  },
  {
    id: 135,
    title: 'Pagamento de Encargos Bancários',
    description: {
      technical: 'Pagamento de 10.000 AOA referente a manutenção de conta bancária.',
      simple: 'A empresa pagou 10.000 AOA de encargos bancários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 136,
    title: 'Compra de Ferramentas para Oficina',
    description: {
      technical: 'Aquisição de ferramentas por 50.000 AOA.',
      simple: 'A empresa comprou ferramentas por 50.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 137,
    title: 'Recebimento de Receita por Exportação',
    description: {
      technical: 'Recebimento de 400.000 AOA por serviços exportados para empresa estrangeira.',
      simple: 'A empresa recebeu 400.000 AOA por exportação de serviços.',
    },
    activities: ['Serviços'],
  },
  {
    id: 138,
    title: 'Pagamento de Salários e Benefícios',
    description: {
      technical: 'Pagamento de 800.000 AOA a funcionários incluindo benefícios.',
      simple: 'A empresa pagou 800.000 AOA de salários e benefícios.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 139,
    title: 'Compra de Aparelhos Eletrônicos',
    description: {
      technical: 'Aquisição de smartphones e tablets por 120.000 AOA.',
      simple: 'A empresa comprou smartphones e tablets por 120.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 140,
    title: 'Venda de Produto a Dinheiro',
    description: {
      technical: 'Venda de mercadorias por 90.000 AOA recebidos em numerário.',
      simple: 'A empresa vendeu produtos e recebeu 90.000 AOA em dinheiro.',
    },
    activities: ['Comércio'],
  },
  {
    id: 141,
    title: 'Recebimento de Receita de Consultoria Empresarial',
    description: {
      technical: 'Recebimento de 300.000 AOA por serviços de consultoria empresarial.',
      simple: 'A empresa recebeu 300.000 AOA por consultoria empresarial.',
    },
    activities: ['Serviços'],
  },
  {
    id: 142,
    title: 'Pagamento de Transporte de Funcionários',
    description: {
      technical: 'Pagamento de 55.000 AOA por transporte coletivo de funcionários.',
      simple: 'A empresa pagou 55.000 AOA pelo transporte dos funcionários.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 143,
    title: 'Compra de Software de Contabilidade',
    description: {
      technical: 'Aquisição de software contábil por 180.000 AOA.',
      simple: 'A empresa comprou software de contabilidade por 180.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 144,
    title: 'Venda de Serviço de Marketing Digital',
    description: {
      technical: 'Prestação de serviço de marketing digital faturado em 220.000 AOA.',
      simple: 'A empresa prestou serviço de marketing digital e recebeu 220.000 AOA.',
    },
    activities: ['Serviços'],
  },
  {
    id: 145,
    title: 'Pagamento de Impostos Municipais',
    description: {
      technical: 'Pagamento de 50.000 AOA referentes a impostos municipais.',
      simple: 'A empresa pagou 50.000 AOA de impostos municipais.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 146,
    title: 'Compra de Material de Construção',
    description: {
      technical: 'Aquisição de cimento, tijolos e areia por 150.000 AOA.',
      simple: 'A empresa comprou material de construção por 150.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 147,
    title: 'Recebimento de Receita de Serviços Técnicos',
    description: {
      technical: 'Recebimento de 180.000 AOA por serviços técnicos prestados.',
      simple: 'A empresa recebeu 180.000 AOA por serviços técnicos.',
    },
    activities: ['Serviços'],
  },
  {
    id: 148,
    title: 'Pagamento de Fornecedor de Matéria-Prima',
    description: {
      technical: 'Pagamento de 210.000 AOA a fornecedor de matéria-prima.',
      simple: 'A empresa pagou 210.000 AOA ao fornecedor de matéria-prima.',
    },
    activities: ['Comércio'],
  },
  {
    id: 149,
    title: 'Venda de Produto Exportado',
    description: {
      technical: 'Venda de mercadorias para empresa estrangeira no valor de 500.000 AOA.',
      simple: 'A empresa vendeu produtos para o exterior por 500.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 150,
    title: 'Pagamento de Serviços de Consultoria',
    description: {
      technical: 'Pagamento de 100.000 AOA por consultoria externa.',
      simple: 'A empresa pagou 100.000 AOA por serviços de consultoria.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 151,
    title: 'Recebimento de Receita de Treinamento Corporativo',
    description: {
      technical: 'Recebimento de 250.000 AOA por cursos de treinamento corporativo.',
      simple: 'A empresa recebeu 250.000 AOA por treinamento corporativo.',
    },
    activities: ['Serviços'],
  },
  {
    id: 152,
    title: 'Compra de Móveis para Escritório',
    description: {
      technical: 'Aquisição de mesas, cadeiras e armários por 100.000 AOA.',
      simple: 'A empresa comprou móveis de escritório por 100.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 153,
    title: 'Pagamento de Seguro Patrimonial',
    description: {
      technical: 'Pagamento de 200.000 AOA de seguro patrimonial anual.',
      simple: 'A empresa pagou 200.000 AOA de seguro patrimonial.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 154,
    title: 'Venda de Serviços de Consultoria Online',
    description: {
      technical: 'Prestação de serviços de consultoria online faturados em 180.000 AOA.',
      simple: 'A empresa prestou serviços de consultoria online e recebeu 180.000 AOA.',
    },
    activities: ['Serviços'],
  },
  {
    id: 155,
    title: 'Pagamento de Serviços de Marketing',
    description: {
      technical: 'Pagamento de 75.000 AOA por serviços de marketing terceirizados.',
      simple: 'A empresa pagou 75.000 AOA por serviços de marketing.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 156,
    title: 'Compra de Equipamentos de Escritório',
    description: {
      technical: 'Aquisição de impressoras, scanners e projetores por 90.000 AOA.',
      simple: 'A empresa comprou equipamentos de escritório por 90.000 AOA.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 157,
    title: 'Recebimento de Receita de Serviços de TI',
    description: {
      technical: 'Recebimento de 300.000 AOA por serviços de tecnologia da informação.',
      simple: 'A empresa recebeu 300.000 AOA por serviços de TI.',
    },
    activities: ['Serviços'],
  },
  {
    id: 158,
    title: 'Pagamento de Serviços de Segurança',
    description: {
      technical: 'Pagamento de 85.000 AOA a empresa de segurança privada.',
      simple: 'A empresa pagou 85.000 AOA por serviços de segurança.',
    },
    activities: ['Comércio', 'Serviços'],
  },
  {
    id: 159,
    title: 'Venda de Produto a Prazo',
    description: {
      technical: 'Venda de mercadorias no valor de 300.000 AOA faturadas a prazo. IVA incluído.',
      simple: 'A empresa vendeu produtos a prazo por 300.000 AOA.',
    },
    activities: ['Comércio'],
  },
  {
    id: 160,
    title: 'Recebimento de Receita de Serviços de Consultoria Empresarial',
    description: {
      technical: 'Recebimento de 350.000 AOA por serviços de consultoria empresarial.',
      simple: 'A empresa recebeu 350.000 AOA por consultoria empresarial.',
    },
    activities: ['Serviços'],
  },

      

];
