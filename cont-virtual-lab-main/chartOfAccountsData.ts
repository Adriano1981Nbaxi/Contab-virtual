// FIX: Replaced placeholder content with a comprehensive list of account definitions.
// FIX: Corrected import path for types
import type { AccountDefinition } from './types';

export const ACCOUNT_DEFINITIONS: AccountDefinition[] = [
  // Assets
  {
    id: '111',
    name: 'Caixa',
    technical: 'Representa o dinheiro físico (notas e moedas) que a empresa possui em suas instalações para pequenas despesas e transações.',
    simple: 'É o dinheiro vivo que a empresa tem guardado no seu cofre ou gaveta para usar no dia-a-dia.'
  },
  {
    id: '112',
    name: 'Depósitos à Ordem',
    technical: 'Refere-se ao saldo monetário disponível na conta bancária da empresa, que pode ser movimentado a qualquer momento através de cheques, transferências ou cartões.',
    simple: 'É o dinheiro que a empresa tem no banco e pode usar quando quiser.'
  },
  {
    id: '121',
    name: 'Clientes',
    technical: 'Regista os valores que os clientes devem à empresa por produtos vendidos ou serviços prestados a crédito (a prazo).',
    simple: 'É o dinheiro que os clientes ainda não pagaram à empresa por compras feitas.'
  },
  {
    id: '131',
    name: 'Mercadorias',
    technical: 'Inventário de produtos que a empresa compra com o objetivo de revender, apurando um lucro na transação. O seu valor é o custo de aquisição.',
    simple: 'São os produtos que a empresa tem em stock para vender aos clientes.'
  },
  {
    id: '141',
    name: 'Equipamento de Escritório',
    technical: 'Ativos tangíveis de longa duração utilizados nas operações administrativas da empresa, como computadores, impressoras, mesas e cadeiras.',
    simple: 'São os móveis e equipamentos que a empresa usa no escritório, como computadores e mesas.'
  },

  // Liabilities
  {
    id: '211',
    name: 'Fornecedores',
    technical: 'Regista as dívidas da empresa para com os seus fornecedores por aquisição de bens ou serviços a crédito.',
    simple: 'É o dinheiro que a empresa deve aos seus fornecedores por coisas que comprou e ainda não pagou.'
  },
  {
    id: '221',
    name: 'Empréstimos Bancários',
    technical: 'Obrigações financeiras contraídas junto de instituições de crédito, que devem ser reembolsadas com juros num prazo definido.',
    simple: 'É o dinheiro que a empresa pediu emprestado ao banco e tem que pagar de volta com juros.'
  },
  {
    id: '241',
    name: 'Estado - IVA Liquidado',
    technical: 'Regista o Imposto sobre o Valor Acrescentado que a empresa cobrou dos seus clientes nas vendas e que deve entregar ao Estado.',
    simple: 'É o valor do IVA que a empresa recebeu dos clientes e que precisa de entregar ao governo.'
  },
  {
    id: '242',
    name: 'Estado - IRT a Pagar',
    technical: 'Valor do Imposto sobre o Rendimento do Trabalho retido nos salários dos funcionários e que a empresa deve entregar à Administração Geral Tributária.',
    simple: 'É o imposto sobre os salários dos funcionários que a empresa desconta e guarda para entregar ao governo.'
  },
  {
    id: '243',
    name: 'Estado - Segurança Social a Pagar',
    technical: 'Montante total das contribuições (parte do funcionário e parte da empresa) para o INSS, pendente de pagamento à Segurança Social.',
    simple: 'É o dinheiro da Segurança Social (do funcionário e da empresa) que precisa ser pago ao INSS.'
  },
  {
    id: '251',
    name: 'Pessoal - Ordenados a Pagar',
    technical: 'Regista o valor líquido dos salários que a empresa deve aos seus funcionários num determinado período, antes do pagamento ser efetuado.',
    simple: 'É o valor total dos salários que a empresa tem que pagar aos funcionários no final do mês.'
  },
  {
      id: '252',
      name: 'Encargos sobre Remunerações',
      technical: 'Conta que agrega os custos da empresa com os seus colaboradores para além do salário bruto, como a contribuição patronal para a Segurança Social e provisões para subsídios.',
      simple: 'São os custos extra que a empresa tem com os funcionários, para além do salário, como a sua parte da Segurança Social.'
  },

  // Equity
  {
    id: '311',
    name: 'Capital Social',
    technical: 'Representa o investimento inicial (em dinheiro ou bens) feito pelos sócios ou acionistas para constituir a empresa.',
    simple: 'É o dinheiro que os donos puseram na empresa para ela começar a funcionar.'
  },
  {
    id: '321',
    name: 'Resultados Transitados',
    technical: 'Acumula os lucros ou prejuízos de exercícios anteriores que não foram distribuídos aos sócios nem levados a reservas.',
    simple: 'São os lucros (ou prejuízos) de anos anteriores que ficaram guardados na empresa.'
  },

  // Revenue
  {
    id: '411',
    name: 'Venda de Mercadorias',
    technical: 'Regista o valor total das receitas geradas pela venda de produtos que fazem parte da atividade principal da empresa.',
    simple: 'É todo o dinheiro que entra na empresa pela venda dos seus produtos.'
  },
  {
    id: '421',
    name: 'Prestação de Serviços',
    technical: 'Regista o valor total das receitas provenientes da prestação de serviços que correspondem à atividade principal da empresa.',
    simple: 'É todo o dinheiro que a empresa ganha por fazer trabalhos para os seus clientes.'
  },

  // Expenses
  {
    id: '511',
    name: 'Custo das Mercadorias Vendidas',
    technical: 'Representa o custo de aquisição das mercadorias que foram vendidas durante o período. É a contrapartida da receita de Venda de Mercadorias.',
    simple: 'É o preço que a empresa pagou pelos produtos que vendeu.'
  },
  {
    id: '521',
    name: 'Salários',
    technical: 'Regista o custo total com os salários brutos dos funcionários da empresa antes de quaisquer deduções.',
    simple: 'É o valor total do salário dos funcionários antes dos descontos (impostos, segurança social).'
  },
  {
    id: '522',
    name: 'Renda do Escritório',
    technical: 'Despesa incorrida com o aluguer do espaço físico onde a empresa desenvolve as suas atividades.',
    simple: 'É o dinheiro que a empresa paga todos os meses pelo aluguer do escritório.'
  },
  {
    id: '523',
    name: 'Eletricidade e Água',
    technical: 'Gastos com os serviços de utilidade pública essenciais para o funcionamento do escritório e das operações da empresa.',
    simple: 'É o custo das contas de luz e água da empresa.'
  },
  {
    id: '524',
    name: 'Encargos sobre Remunerações',
    technical: 'Despesas da empresa relativas às contribuições obrigatórias sobre os salários, como a contribuição patronal para a Segurança Social (INSS).',
    simple: 'É a parte que a empresa tem que pagar à Segurança Social pelos seus funcionários.'
  },
  {
    id: '525',
    name: 'Subsídio de Férias e Natal',
    technical: 'Despesa relativa aos encargos com os subsídios de férias e de Natal devidos aos colaboradores, geralmente provisionada mensalmente (duodécimos).',
    simple: 'É o custo com o dinheiro extra que a empresa paga aos funcionários nas férias e no Natal.'
  }
];