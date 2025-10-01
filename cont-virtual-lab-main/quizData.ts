// FIX: Corrected import path for types
import type { QuizQuestion } from './types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: {
      technical: "A equação fundamental da contabilidade é: Ativo = Passivo - Capital Próprio.",
      simple: "A regra principal da contabilidade diz que as coisas que a empresa tem são iguais ao que ela deve menos o dinheiro que os donos investiram."
    },
    answer: false,
    explanation: "Incorreto. A equação fundamental da contabilidade é Ativo = Passivo + Capital Próprio. O total de recursos da empresa (Ativos) deve ser igual à soma das suas obrigações (Passivo) e o capital dos sócios (Capital Próprio)."
  },
  {
    id: 2,
    question: {
      technical: "As contas de 'Despesas' e 'Ativos' têm natureza devedora, ou seja, aumentam com débitos.",
      simple: "Contas de gastos e de bens da empresa aumentam de valor quando se regista um 'débito' nelas."
    },
    answer: true,
    explanation: "Correto. As contas do Ativo (bens e direitos) e de Despesas (gastos) aumentam o seu saldo quando são debitadas e diminuem quando são creditadas."
  },
  {
    id: 3,
    question: {
      technical: "O método das partidas dobradas significa que para cada lançamento, o total de débitos deve ser igual ao total de créditos.",
      simple: "A regra das 'partidas dobradas' quer dizer que, em qualquer registo, o valor total do que entra deve ser igual ao valor total do que sai."
    },
    answer: true,
    explanation: "Correto. Este é o princípio fundamental da contabilidade moderna. Todo débito numa conta corresponde a um crédito de igual valor em uma ou mais contas, mantendo a equação contábil sempre em equilíbrio."
  },
  {
    id: 4,
    question: {
      technical: "A compra de um veículo a prazo aumenta o Passivo e diminui o Ativo.",
      simple: "Quando a empresa compra um carro e não paga na hora, ela fica com mais dívidas e, ao mesmo tempo, fica com menos bens."
    },
    answer: false,
    explanation: "Incorreto. A compra de um veículo a prazo aumenta o Ativo (na conta de 'Equipamento de Transporte') e também aumenta o Passivo (na conta 'Fornecedores de Imobilizado' ou 'Financiamentos'), pois uma nova dívida foi contraída."
  },
  {
    id: 5,
    question: {
      technical: "Uma receita é considerada 'realizada' apenas quando o dinheiro é efetivamente recebido, segundo o regime de caixa.",
      simple: "No 'regime de caixa', a empresa só pode dizer que ganhou dinheiro quando o dinheiro realmente entrar na sua conta."
    },
    answer: true,
    explanation: "Correto. No regime de caixa, as receitas e despesas são reconhecidas apenas no momento do seu recebimento ou pagamento, independentemente de quando a venda ou o serviço ocorreu."
  },
  {
    id: 6,
    question: {
      technical: "O Balancete de Verificação serve para comprovar que o total de saldos devedores é igual ao total de saldos credores, mas não garante a ausência de todos os tipos de erros.",
      simple: "O Balancete prova que a soma dos débitos é igual à dos créditos, mas mesmo assim podem existir erros escondidos nos lançamentos."
    },
    answer: true,
    explanation: "Correto. O balancete confirma o equilíbrio das partidas dobradas, mas não detecta erros como a omissão de um lançamento ou o lançamento de um valor correto em uma conta errada."
  },
  {
    id: 7,
    question: {
      technical: "Depreciação é o processo de alocação do custo de um ativo tangível ao longo de sua vida útil. É uma despesa que não envolve desembolso de caixa.",
      simple: "Depreciação é registar o desgaste de um equipamento como um gasto, mesmo que não saia dinheiro da empresa naquele momento."
    },
    answer: true,
    explanation: "Correto. A depreciação reconhece o desgaste ou obsolescência de um ativo, registando uma despesa no período. No entanto, o pagamento pelo ativo ocorreu na sua compra, não no momento do registo da depreciação."
  },
  {
    id: 8,
    question: {
      technical: "A conta 'Resultados Transitados' pertence ao grupo do Passivo.",
      simple: "A conta que guarda os lucros de anos anteriores faz parte das dívidas da empresa."
    },
    answer: false,
    explanation: "Incorreto. A conta 'Resultados Transitados' (ou 'Lucros Acumulados') faz parte do Capital Próprio, representando os lucros ou prejuízos de exercícios anteriores que não foram distribuídos."
  },
  {
    id: 9,
    question: {
      technical: "O pagamento de uma dívida a um fornecedor resulta num débito na conta 'Fornecedores' e num crédito na conta 'Caixa' ou 'Banco'.",
      simple: "Pagar a um fornecedor significa debitar a conta 'Fornecedores' e creditar a conta 'Banco'."
    },
    answer: true,
    explanation: "Correto. Ao pagar a dívida, diminui-se o Passivo (debitando 'Fornecedores') e diminui-se o Ativo (creditando 'Caixa' ou 'Banco')."
  },
  {
    id: 10,
    question: {
      technical: "A Demonstração de Resultados (DR) mostra a posição financeira da empresa numa data específica.",
      simple: "O relatório de lucros e perdas mostra uma fotografia do que a empresa tem e deve num único dia."
    },
    answer: false,
    explanation: "Incorreto. A Demonstração de Resultados (DR) mostra o desempenho financeiro (receitas, despesas e resultado) ao longo de um período. O documento que mostra a posição financeira numa data específica é o Balanço Patrimonial."
  }
];