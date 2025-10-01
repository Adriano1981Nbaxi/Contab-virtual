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
  },

  {
    id: 11,
    question: {
      technical: "O regime de competência reconhece receitas e despesas no período em que ocorrem, independentemente do recebimento ou pagamento.",
      simple: "No regime de competência, a empresa regista os ganhos e gastos no momento em que acontecem, mesmo que ainda não tenha recebido ou pago o dinheiro."
    },
    answer: true,
    explanation: "Correto. Esse é o princípio da competência: registrar receitas quando são ganhas e despesas quando são incorridas, sem depender do fluxo de caixa."
  },
  {
    id: 12,
    question: {
      technical: "O Capital Próprio é considerado uma obrigação da empresa para com terceiros.",
      simple: "O dinheiro que os sócios colocam na empresa é tratado como uma dívida a ser paga a outras pessoas."
    },
    answer: false,
    explanation: "Incorreto. O Capital Próprio representa os recursos dos sócios investidos na empresa, não é uma obrigação com terceiros."
  },
  {
    id: 13,
    question: {
      technical: "As provisões são passivos de prazo ou valor incertos.",
      simple: "Provisão é uma dívida que a empresa sabe que vai ter, mas ainda não sabe exatamente o valor ou a data do pagamento."
    },
    answer: true,
    explanation: "Correto. Provisões são reconhecidas quando existe uma obrigação presente e provável saída de recursos, mas com incerteza quanto ao valor ou prazo."
  },
  {
    id: 14,
    question: {
      technical: "A conta 'Caixa' pode ter saldo credor em situações normais.",
      simple: "É normal a conta do caixa da empresa ficar negativa (com mais saídas do que entradas)."
    },
    answer: false,
    explanation: "Incorreto. A conta 'Caixa' é uma conta de Ativo e só pode ter saldo devedor. Um saldo credor indicaria erro no registo."
  },
  {
    id: 15,
    question: {
      technical: "O Patrimônio Líquido pode assumir saldo negativo em caso de prejuízos acumulados.",
      simple: "Se a empresa tiver muitos prejuízos, o capital dos donos pode ficar negativo."
    },
    answer: true,
    explanation: "Correto. Quando os prejuízos acumulados superam o capital e reservas, o Patrimônio Líquido pode tornar-se negativo."
  },
  {
    id: 16,
    question: {
      technical: "A compra de mercadorias à vista aumenta o Ativo e o Passivo.",
      simple: "Comprar mercadorias pagando na hora aumenta tanto os bens quanto as dívidas da empresa."
    },
    answer: false,
    explanation: "Incorreto. A compra à vista aumenta o Ativo (Estoque), mas diminui outro Ativo (Caixa ou Banco). Não altera o Passivo."
  },
  {
    id: 17,
    question: {
      technical: "O regime de caixa é o mais utilizado para fins societários no Brasil.",
      simple: "No Brasil, as empresas normalmente usam o regime de caixa para registar suas contas."
    },
    answer: false,
    explanation: "Incorreto. Para fins societários e contábeis, o regime de competência é o exigido. O regime de caixa é mais usado para fins gerenciais ou fiscais simplificados."
  },
  {
    id: 18,
    question: {
      technical: "As receitas antecipadas são classificadas como Passivo.",
      simple: "Se a empresa recebe dinheiro antes de entregar o produto ou serviço, isso é considerado uma dívida temporária."
    },
    answer: true,
    explanation: "Correto. Receitas antecipadas representam uma obrigação de entregar bens ou serviços no futuro, logo são classificadas como Passivo."
  },
  {
    id: 19,
    question: {
      technical: "As despesas do período sempre diminuem o Patrimônio Líquido.",
      simple: "Sempre que a empresa tem gastos, isso reduz o capital dos donos."
    },
    answer: true,
    explanation: "Correto. As despesas reduzem o resultado do período e, consequentemente, o Patrimônio Líquido."
  },
  {
    id: 20,
    question: {
      technical: "A Demonstração de Fluxo de Caixa (DFC) é obrigatória apenas para companhias abertas.",
      simple: "Somente empresas que têm ações na bolsa precisam apresentar o relatório de entradas e saídas de dinheiro."
    },
    answer: false,
    explanation: "Incorreto. A DFC é obrigatória para sociedades de grande porte, inclusive fechadas, não apenas para companhias abertas."
  },
  {
    id: 21,
    question: {
      technical: "As reservas de lucros fazem parte do Patrimônio Líquido.",
      simple: "O dinheiro guardado dos lucros anteriores faz parte do capital próprio da empresa."
    },
    answer: true,
    explanation: "Correto. As reservas de lucros são componentes do Patrimônio Líquido, representando lucros retidos para finalidades específicas."
  },
  {
    id: 22,
    question: {
      technical: "O lançamento contábil de uma despesa de aluguel paga antecipadamente deve ser reconhecido como despesa no momento do pagamento.",
      simple: "Se a empresa pagar vários meses de aluguel de uma vez, deve registrar tudo como gasto já naquele dia."
    },
    answer: false,
    explanation: "Incorreto. Aluguéis pagos antecipadamente são registrados como Ativo (despesa antecipada) e apropriados como despesa ao longo do tempo."
  },
  {
    id: 23,
    question: {
      technical: "As contas retificadoras do Ativo, como 'Depreciação Acumulada', possuem natureza credora.",
      simple: "Algumas contas que diminuem os bens da empresa ficam do lado do crédito."
    },
    answer: true,
    explanation: "Correto. Contas retificadoras do Ativo reduzem o saldo de outras contas de Ativo e apresentam natureza credora."
    },
    {
      id: 24,
      question: {
        technical: "Dividendos a pagar são registrados como uma conta do Patrimônio Líquido.",
        simple: "O valor que a empresa deve distribuir aos sócios entra no capital próprio."
      },
      answer: false,
      explanation: "Incorreto. Dividendos a pagar representam uma obrigação da empresa com os acionistas e, portanto, são Passivo."
    },
    {
      id: 25,
      question: {
        technical: "O Balanço Patrimonial apresenta as receitas e despesas da empresa durante um período.",
        simple: "O balanço mostra os ganhos e os gastos da empresa ao longo de um ano."
      },
      answer: false,
      explanation: "Incorreto. O Balanço Patrimonial mostra a posição patrimonial e financeira em uma data específica. As receitas e despesas aparecem na Demonstração de Resultados."
    },
    {
      id: 26,
      question: {
        technical: "A Demonstração de Resultados do Exercício (DRE) pode apresentar lucro ou prejuízo como resultado final.",
        simple: "O relatório de ganhos e gastos pode terminar mostrando que a empresa lucrou ou perdeu."
      },
      answer: true,
      explanation: "Correto. A DRE demonstra o desempenho da empresa em um período, evidenciando lucro ou prejuízo líquido."
    },
    {
      id: 27,
      question: {
        technical: "A conta 'Empréstimos a Pagar' deve ser classificada como Ativo Circulante.",
        simple: "O dinheiro que a empresa deve ao banco fica na parte dos bens de curto prazo."
      },
      answer: false,
      explanation: "Incorreto. Empréstimos a pagar representam obrigações da empresa, logo são classificados como Passivo Circulante ou Não Circulante."
    },
    {
      id: 28,
      question: {
        technical: "Receitas financeiras, como juros recebidos, aumentam o resultado da empresa.",
        simple: "Se a empresa ganhar juros do banco, isso aumenta o lucro."
      },
      answer: true,
      explanation: "Correto. Receitas financeiras elevam o resultado do período, compondo a Demonstração de Resultados."
    },
    {
      id: 29,
      question: {
        technical: "A duplicata a receber representa uma obrigação da empresa para com clientes.",
        simple: "Se a empresa tem duplicatas a receber, significa que ela está devendo aos clientes."
      },
      answer: false,
      explanation: "Incorreto. Duplicatas a receber representam direitos da empresa sobre clientes, logo são Ativo."
    },
    {
      id: 30,
      question: {
        technical: "A conta 'Estoque' é classificada como Ativo Circulante.",
        simple: "Os produtos que a empresa tem para vender ficam no grupo de bens de curto prazo."
      },
      answer: true,
      explanation: "Correto. Estoques são bens destinados à venda e classificados como Ativo Circulante, pois se espera sua realização em até um ano."
    },
    {
    id: 31,
    question: {
      technical: "Os empréstimos concedidos a terceiros são classificados como Ativo.",
      simple: "Quando a empresa empresta dinheiro para alguém, isso é registrado como um bem da empresa."
    },
    answer: true,
    explanation: "Correto. Empréstimos concedidos geram direito de receber no futuro, portanto são Ativo."
  },
  {
    id: 32,
    question: {
      technical: "A conta 'Fornecedores' tem natureza devedora.",
      simple: "As dívidas da empresa com fornecedores aumentam do lado do débito."
    },
    answer: false,
    explanation: "Incorreto. A conta 'Fornecedores' é do Passivo, e sua natureza é credora, aumentando com créditos."
  },
  {
    id: 33,
    question: {
      technical: "A aquisição de um imóvel à vista altera apenas a composição do Ativo.",
      simple: "Comprar um prédio pagando na hora só muda os tipos de bens que a empresa tem."
    },
    answer: true,
    explanation: "Correto. Há troca entre contas de Ativo (saída de Caixa/Banco e entrada de Imóveis), sem afetar Passivo ou Patrimônio Líquido."
  },
  {
    id: 34,
    question: {
      technical: "O lucro acumulado de exercícios anteriores aumenta o Passivo da empresa.",
      simple: "Se a empresa guarda lucros de anos anteriores, isso aumenta as dívidas dela."
    },
    answer: false,
    explanation: "Incorreto. Lucros acumulados fazem parte do Patrimônio Líquido, não do Passivo."
  },
  {
    id: 35,
    question: {
      technical: "Descontos concedidos a clientes reduzem a receita bruta de vendas.",
      simple: "Quando a empresa dá desconto ao cliente, isso diminui o total de vendas registradas."
    },
    answer: true,
    explanation: "Correto. Descontos incondicionais concedidos reduzem a receita bruta, compondo a receita líquida."
  },
  {
    id: 36,
    question: {
      technical: "O ativo intangível inclui bens físicos como terrenos e máquinas.",
      simple: "Na contabilidade, os intangíveis são as coisas físicas que a empresa possui, como carros e prédios."
    },
    answer: false,
    explanation: "Incorreto. Ativos intangíveis não têm substância física, como marcas, patentes e softwares."
  },
  {
    id: 37,
    question: {
      technical: "As contas do Passivo aumentam com crédito e diminuem com débito.",
      simple: "As dívidas da empresa crescem quando são creditadas e caem quando são debitadas."
    },
    answer: true,
    explanation: "Correto. A natureza das contas do Passivo é credora."
  },
  {
    id: 38,
    question: {
      technical: "A reavaliação de ativos sempre gera aumento no resultado do período.",
      simple: "Sempre que um bem é reavaliado para mais, isso aumenta diretamente o lucro da empresa."
    },
    answer: false,
    explanation: "Incorreto. A reavaliação pode gerar ajustes diretamente no Patrimônio Líquido, não necessariamente no resultado do período."
  },
  {
    id: 39,
    question: {
      technical: "A conta 'Banco Conta Movimento' faz parte do Ativo Circulante.",
      simple: "O dinheiro disponível na conta bancária da empresa fica nos bens de curto prazo."
    },
    answer: true,
    explanation: "Correto. Saldos bancários disponíveis são Ativo Circulante."
  },
  {
    id: 40,
    question: {
      technical: "Os adiantamentos de clientes são registrados como Ativo Circulante.",
      simple: "Se o cliente paga adiantado, a empresa registra esse valor como se fosse um bem dela."
    },
    answer: false,
    explanation: "Incorreto. Adiantamentos de clientes representam obrigação futura de entrega de bens ou serviços, logo são Passivo Circulante."
  },
  {
    id: 31,
    question: {
      technical: "O Princípio da Entidade estabelece que o patrimônio da empresa deve ser separado do patrimônio dos sócios.",
      simple: "As coisas da empresa não se misturam com as coisas dos donos.",
    },
    answer: true,
    explanation: "Correto. O Princípio da Entidade garante que a contabilidade registre apenas fatos relacionados ao patrimônio da empresa, sem confundi-lo com o dos proprietários.",
  },
  {
    id: 32,
    question: {
      technical: "As provisões para perdas prováveis e mensuráveis devem ser reconhecidas como passivo.",
      simple: "Se a empresa já sabe que vai ter um gasto futuro certo e pode calcular o valor, isso deve aparecer como dívida.",
    },
    answer: true,
    explanation: "Correto. De acordo com as normas contábeis, provisões devem ser registradas quando há obrigação presente e é possível estimar o valor de forma confiável.",
  },
  {
    id: 33,
    question: {
      technical: "O Ativo Circulante é composto apenas por bens que a empresa pode vender.",
      simple: "O Ativo Circulante mostra só o que a empresa pode vender, como mercadorias.",
    },
    answer: false,
    explanation: "Incorreto. O Ativo Circulante inclui bens e direitos realizáveis em até 12 meses, como estoques, caixa, bancos e contas a receber, não apenas mercadorias.",
  },
  {
    id: 34,
    question: {
      technical: "O reconhecimento da receita deve ocorrer no momento da assinatura do contrato de venda, mesmo que o bem ainda não tenha sido entregue.",
      simple: "A empresa já pode dizer que ganhou dinheiro quando assina o contrato, mesmo sem entregar o produto.",
    },
    answer: false,
    explanation: "Incorreto. Segundo o regime de competência, a receita deve ser reconhecida quando ocorre a transferência dos riscos e benefícios, geralmente na entrega do bem ou serviço.",
  },
  {
    id: 35,
    question: {
      technical: "As obrigações trabalhistas, como férias e 13º salário, devem ser provisionadas mensalmente.",
      simple: "A cada mês a empresa precisa reservar um valor para pagar férias e 13º salário dos empregados.",
    },
    answer: true,
    explanation: "Correto. Essas obrigações são despesas do período e devem ser apropriadas mensalmente, mesmo que o pagamento aconteça depois.",
  },
  {
    id: 36,
    question: {
      technical: "O Balanço Patrimonial é um relatório contábil que demonstra o resultado do exercício da empresa.",
      simple: "O Balanço mostra o lucro ou prejuízo da empresa durante o ano.",
    },
    answer: false,
    explanation: "Incorreto. O Balanço Patrimonial mostra a posição financeira em uma data específica (ativos, passivos e patrimônio líquido). O resultado do exercício é mostrado na Demonstração de Resultados.",
  },
  {
    id: 37,
    question: {
      technical: "Os juros sobre capital próprio podem ser contabilizados como despesa financeira.",
      simple: "O pagamento de juros aos sócios entra como um gasto da empresa.",
    },
    answer: false,
    explanation: "Incorreto. Os juros sobre capital próprio são tratados como distribuição de resultados, não como despesa operacional ou financeira.",
  },
  {
    id: 38,
    question: {
      technical: "A Demonstração de Fluxo de Caixa pode ser elaborada pelo método direto ou indireto.",
      simple: "O relatório de entrada e saída de dinheiro pode ser feito de duas formas diferentes: mostrando os recebimentos e pagamentos ou ajustando o lucro.",
    },
    answer: true,
    explanation: "Correto. O método direto mostra entradas e saídas de caixa; o indireto parte do lucro líquido e ajusta pelas variações de contas não monetárias e operacionais.",
  },
  {
    id: 39,
    question: {
      technical: "O regime de competência reconhece receitas e despesas apenas quando o dinheiro é recebido ou pago.",
      simple: "Na competência, só se registra quando o dinheiro entra ou sai da empresa.",
    },
    answer: false,
    explanation: "Incorreto. O regime de competência reconhece receitas e despesas no período em que ocorrem, independentemente de recebimento ou pagamento.",
  },
  {
    id: 40,
    question: {
      technical: "As reservas de lucros fazem parte do Patrimônio Líquido.",
      simple: "O dinheiro que a empresa guarda de lucros anteriores fica no Patrimônio Líquido.",
    },
    answer: true,
    explanation: "Correto. As reservas de lucros representam lucros retidos pela empresa e compõem o Patrimônio Líquido.",
  },
  {
    id: 41,
    question: {
      technical: "O método PEPS (Primeiro a Entrar, Primeiro a Sair) avalia os estoques considerando que as primeiras unidades compradas são as primeiras a serem vendidas.",
      simple: "No método PEPS, o que a empresa comprou primeiro é considerado vendido primeiro.",
    },
    answer: true,
    explanation: "Correto. No método PEPS, as saídas de estoque são registradas pelos valores das primeiras compras, e o saldo final reflete os preços mais recentes.",
  },
  {
    id: 42,
    question: {
      technical: "As contas retificadoras do Ativo apresentam saldo credor.",
      simple: "As contas que diminuem o valor dos bens e direitos ficam do lado do crédito.",
    },
    answer: true,
    explanation: "Correto. Contas como depreciação acumulada ou provisão para devedores duvidosos são retificadoras do Ativo e possuem saldo credor.",
  },
  {
    id: 43,
    question: {
      technical: "A equivalência patrimonial é utilizada para avaliar investimentos em coligadas e controladas.",
      simple: "Quando a empresa tem participação em outra, ela avalia esse investimento pela equivalência patrimonial.",
    },
    answer: true,
    explanation: "Correto. Esse método ajusta o valor do investimento pelo percentual de participação da investidora nos resultados da coligada ou controlada.",
  },
  {
    id: 44,
    question: {
      technical: "A Demonstração do Valor Adicionado (DVA) mostra como a riqueza gerada pela empresa foi distribuída entre empregados, governo, sócios e outros.",
      simple: "A DVA mostra para onde vai o valor que a empresa criou: salários, impostos, lucros etc.",
    },
    answer: true,
    explanation: "Correto. A DVA é obrigatória para companhias abertas e evidencia a formação e distribuição da riqueza gerada pela entidade.",
  },
  {
    id: 45,
    question: {
      technical: "O Princípio da Continuidade presume que a empresa continuará suas operações no futuro previsível.",
      simple: "A contabilidade parte da ideia de que a empresa não vai fechar amanhã, mas vai continuar funcionando.",
    },
    answer: true,
    explanation: "Correto. Esse princípio afeta a forma de avaliar ativos e passivos, considerando que a empresa seguirá suas atividades normalmente.",
  },
  {
    id: 46,
    question: {
      technical: "Os dividendos obrigatórios distribuídos aos sócios são contabilizados como despesa operacional.",
      simple: "O pagamento de dividendos é considerado gasto da empresa.",
    },
    answer: false,
    explanation: "Incorreto. Dividendos representam distribuição de lucros aos sócios e são registrados como redução do Patrimônio Líquido, não como despesa.",
  },
  {
    id: 47,
    question: {
      technical: "O impairment é o teste de recuperabilidade aplicado a ativos para verificar se o valor contábil é maior que o valor recuperável.",
      simple: "O teste de impairment verifica se um bem vale menos do que está registrado na contabilidade.",
    },
    answer: true,
    explanation: "Correto. Quando o valor contábil de um ativo excede seu valor recuperável, deve ser reconhecida uma perda por impairment.",
  },
  {
    id: 48,
    question: {
      technical: "A Demonstração das Mutações do Patrimônio Líquido (DMPL) detalha as alterações nas contas do PL ao longo do exercício.",
      simple: "A DMPL mostra como mudaram os lucros, reservas e capital dos sócios durante o ano.",
    },
    answer: true,
    explanation: "Correto. A DMPL evidencia movimentações como constituição de reservas, lucros retidos, dividendos e aumentos de capital.",
  },
  {
    id: 49,
    question: {
      technical: "As notas explicativas fazem parte das demonstrações contábeis e têm a função de complementar e esclarecer informações.",
      simple: "As notas explicativas são usadas para explicar melhor os números dos relatórios contábeis.",
    },
    answer: true,
    explanation: "Correto. As notas explicativas trazem detalhes sobre critérios contábeis, políticas, contingências e outras informações relevantes.",
  },
  {
    id: 50,
    question: {
      technical: "A escrituração contábil pode ser feita sem observar o método das partidas dobradas, desde que o saldo final esteja correto.",
      simple: "Não é obrigatório usar a regra de débito e crédito na contabilidade, o importante é fechar o saldo certo.",
    },
    answer: false,
    explanation: "Incorreto. A escrituração deve obrigatoriamente seguir o método das partidas dobradas, que é a base da contabilidade.",
  },
  {
  id: 51,
  question: {
    technical: "As receitas antecipadas representam valores recebidos pela empresa antes da realização do serviço ou entrega do produto, sendo um Passivo.",
    simple: "Se a empresa recebe dinheiro adiantado por um serviço que ainda não fez, isso é considerado uma dívida (Passivo).",
  },
  answer: true,
  explanation: "Correto. As receitas antecipadas configuram uma obrigação de entregar bens ou serviços no futuro e são classificadas como Passivo até sua realização.",
  },
  {
    id: 52,
    question: {
      technical: "O regime de competência reconhece receitas e despesas apenas quando há entrada ou saída de dinheiro.",
      simple: "Na competência, só se regista receita quando o dinheiro entra e despesa quando sai.",
    },
    answer: false,
    explanation: "Incorreto. No regime de competência, receitas e despesas são reconhecidas no período em que ocorrem, independentemente do recebimento ou pagamento.",
  },
  {
    id: 53,
    question: {
      technical: "A Provisão para Créditos de Liquidação Duvidosa (PCLD) é uma conta retificadora do Ativo.",
      simple: "A provisão para clientes que talvez não paguem diminui o valor das contas a receber.",
    },
    answer: true,
    explanation: "Correto. A PCLD reduz o valor líquido realizável das contas a receber, representando uma estimativa de perdas prováveis.",
  },
  {
    id: 54,
    question: {
      technical: "Os custos fixos variam proporcionalmente ao volume de produção.",
      simple: "Os custos fixos aumentam ou diminuem conforme a produção cresce ou cai.",
    },
    answer: false,
    explanation: "Incorreto. Custos fixos não variam com o nível de produção, como aluguel e salários administrativos.",
  },
  {
    id: 55,
    question: {
      technical: "O Capital Social representa os recursos que os sócios ou acionistas investiram na empresa.",
      simple: "O capital social é o dinheiro ou bens que os donos colocaram na empresa.",
    },
    answer: true,
    explanation: "Correto. O Capital Social é registrado no Patrimônio Líquido e representa a contribuição inicial ou posterior dos sócios.",
  },
  {
    id: 56,
    question: {
      technical: "As reservas de lucros fazem parte do Ativo Circulante.",
      simple: "As reservas de lucros ficam registradas como bens que a empresa tem para usar logo.",
    },
    answer: false,
    explanation: "Incorreto. As reservas de lucros fazem parte do Patrimônio Líquido, não do Ativo.",
  },
  {
    id: 57,
    question: {
      technical: "O Balanço Patrimonial é dividido em dois grandes grupos: Ativo e Passivo.",
      simple: "O balanço tem dois lados: o que a empresa tem e o que deve.",
    },
    answer: true,
    explanation: "Correto. O Balanço Patrimonial apresenta de um lado os Ativos (bens e direitos) e do outro o Passivo e Patrimônio Líquido (obrigações e capital próprio).",
  },
  {
    id: 58,
    question: {
      technical: "O princípio da prudência determina que os ativos e receitas não sejam superestimados, e os passivos e despesas não sejam subestimados.",
      simple: "A prudência manda a empresa não exagerar nos lucros e não esconder dívidas.",
    },
    answer: true,
    explanation: "Correto. O princípio da prudência busca assegurar uma visão conservadora das demonstrações contábeis.",
  },
  {
    id: 59,
    question: {
      technical: "O Livro Razão é o registro cronológico das operações da empresa.",
      simple: "O Razão mostra todas as operações da empresa em ordem de data.",
    },
    answer: false,
    explanation: "Incorreto. O Livro Razão organiza as operações por contas, enquanto o Livro Diário é o registro cronológico.",
  },
  {
    id: 60,
    question: {
      technical: "O fluxo de caixa demonstra a variação do saldo de caixa e equivalentes, destacando entradas e saídas de dinheiro.",
      simple: "O fluxo de caixa mostra quanto dinheiro entrou e saiu da empresa em um período.",
    },
    answer: true,
    explanation: "Correto. O fluxo de caixa é essencial para avaliar a liquidez da empresa, apresentando entradas e saídas de recursos financeiros.",
  },
  {
    id: 61,
    question: {
      technical: "As despesas antecipadas são classificadas como Ativo, pois representam benefícios a serem usufruídos no futuro.",
      simple: "Quando a empresa paga algo adiantado, como aluguel, isso fica no Ativo porque ainda vai usar.",
    },
    answer: true,
    explanation: "Correto. Despesas antecipadas são bens ou direitos que se transformarão em despesa conforme o tempo ou o uso.",
  },
  {
    id: 62,
    question: {
      technical: "O princípio da entidade estabelece que o patrimônio da empresa se confunde com o patrimônio dos sócios.",
      simple: "Segundo a entidade, os bens da empresa e dos donos são tratados como uma coisa só.",
    },
    answer: false,
    explanation: "Incorreto. O princípio da entidade determina que o patrimônio da empresa deve ser separado do patrimônio dos sócios.",
  },
  {
    id: 63,
    question: {
      technical: "A Demonstração de Fluxo de Caixa pode ser elaborada pelo método direto ou indireto.",
      simple: "O fluxo de caixa pode ser feito mostrando todas as entradas e saídas ou começando pelo lucro e ajustando.",
    },
    answer: true,
    explanation: "Correto. Ambos os métodos são aceitos pelas normas contábeis, embora o indireto seja mais utilizado.",
  },
  {
    id: 64,
    question: {
      technical: "O teste de impairment é aplicado exclusivamente a estoques.",
      simple: "O impairment só serve para verificar se os estoques perderam valor.",
    },
    answer: false,
    explanation: "Incorreto. O teste de impairment é aplicado a ativos de longa duração, como imobilizado e intangível, não apenas a estoques.",
  },
  {
    id: 65,
    question: {
      technical: "A depreciação acumulada é uma conta redutora do Ativo Imobilizado.",
      simple: "A depreciação acumulada diminui o valor dos bens como máquinas e carros no balanço.",
    },
    answer: true,
    explanation: "Correto. Ela reduz o valor contábil do imobilizado, representando a perda de valor ao longo do tempo.",
  },
  {
    id: 66,
    question: {
      technical: "A Demonstração de Resultados é sempre elaborada pelo regime de caixa.",
      simple: "A demonstração de lucros e perdas só considera quando entra e sai dinheiro.",
    },
    answer: false,
    explanation: "Incorreto. A DR é elaborada pelo regime de competência, não pelo regime de caixa.",
  },
  {
    id: 67,
    question: {
      technical: "O método UEPS (Último a Entrar, Primeiro a Sair) é aceito pelas normas internacionais de contabilidade (IFRS).",
      simple: "O método em que o que entrou por último sai primeiro é aceito internacionalmente.",
    },
    answer: false,
    explanation: "Incorreto. O método UEPS não é aceito pelo IFRS nem pelo CPC no Brasil.",
  },
  {
    id: 68,
    question: {
      technical: "O passivo contingente deve ser registrado contabilmente sempre que identificado.",
      simple: "Qualquer risco de dívida futura precisa ser registrado como Passivo.",
    },
    answer: false,
    explanation: "Incorreto. Passivos contingentes são apenas divulgados em notas explicativas, salvo quando a perda é provável e mensurável.",
  },
  {
    id: 69,
    question: {
      technical: "A equivalência patrimonial reflete os efeitos patrimoniais dos investimentos relevantes em outras empresas.",
      simple: "Quando a empresa tem participação em outra, deve ajustar seus registros para refletir isso.",
    },
    answer: true,
    explanation: "Correto. É um método de avaliação de investimentos que reconhece a influência significativa no resultado da investida.",
  },
  {
    id: 70,
    question: {
      technical: "O lucro líquido é apurado antes da provisão de imposto de renda e contribuição social.",
      simple: "O lucro líquido é calculado sem descontar os impostos sobre o lucro.",
    },
    answer: false,
    explanation: "Incorreto. O lucro líquido é apurado após a dedução do imposto de renda e da contribuição social sobre o lucro.",
  },

  {
    "id": 71,
    "question": {
      "technical": "O princípio da competência determina que receitas e despesas sejam reconhecidas no momento do pagamento ou recebimento.",
      "simple": "A contabilidade só registra quando o dinheiro entra ou sai.",
    },
    "answer": false,
    "explanation": "Incorreto. Pelo princípio da competência, receitas e despesas devem ser reconhecidas no período em que ocorrem, independentemente do pagamento."
  },
  {
    "id": 72,
    "question": {
      "technical": "O Balanço Patrimonial tem como objetivo apresentar as receitas e despesas do exercício.",
      "simple": "O balanço mostra quanto a empresa lucrou ou gastou no período.",
    },
    "answer": false,
    "explanation": "Incorreto. O Balanço Patrimonial mostra a posição financeira (ativos, passivos e patrimônio líquido) em uma data específica."
  },
  {
    "id": 73,
    "question": {
      "technical": "Estoques são classificados como ativo circulante.",
      "simple": "Mercadorias guardadas para venda são consideradas ativo circulante.",
    },
    "answer": true,
    "explanation": "Correto. Estoques fazem parte do ativo circulante, pois são bens que se transformarão em dinheiro no curto prazo."
  },
  {
    "id": 74,
    "question": {
      "technical": "A provisão para devedores duvidosos é registrada como uma receita operacional.",
      "simple": "A conta de clientes que não pagam aumenta o lucro da empresa.",
    },
    "answer": false,
    "explanation": "Incorreto. Essa provisão é uma despesa ou redutora do ativo, diminuindo o valor de contas a receber."
  },
  {
    "id": 75,
    "question": {
      "technical": "O NIF em Angola significa Número de Identificação Fiscal.",
      "simple": "O NIF é o número que identifica o contribuinte nos impostos em Angola.",
    },
    "answer": true,
    "explanation": "Correto. O NIF é usado pela Administração Geral Tributária (AGT) para identificar pessoas físicas e jurídicas."
  },
  {
    "id": 76,
    "question": {
      "technical": "A compra de mercadorias a prazo afeta o ativo e o passivo da empresa.",
      "simple": "Comprar mercadoria sem pagar mexe no estoque e cria dívida com fornecedor.",
    },
    "answer": true,
    "explanation": "Correto. O ativo (estoques) aumenta e o passivo (fornecedores) também aumenta."
  },
  {
    "id": 77,
    "question": {
      "technical": "A diferença entre custo e despesa é que o custo está ligado à produção e a despesa à administração.",
      "simple": "Custo é o que gasta para produzir, despesa é o que gasta para manter o negócio.",
    },
    "answer": true,
    "explanation": "Correto. Custos se relacionam diretamente com a produção de bens/serviços, enquanto despesas são gastos administrativos e comerciais."
  },
  {
    "id": 78,
    "question": {
      "technical": "A amortização aplica-se aos bens intangíveis.",
      "simple": "A amortização é usada para reduzir o valor de coisas como patentes e marcas.",
    },
    "answer": true,
    "explanation": "Correto. A amortização refere-se à redução do valor contábil de ativos intangíveis ao longo do tempo."
  },
  {
    "id": 79,
    "question": {
      "technical": "O capital social representa os recursos aportados pelos sócios ou acionistas.",
      "simple": "O dinheiro que os donos colocam na empresa é o capital social.",
    },
    "answer": true,
    "explanation": "Correto. O capital social é a contribuição inicial (ou posterior) dos sócios para a formação do patrimônio da empresa."
  },
  {
    "id": 80,
    "question": {
      "technical": "No regime de caixa, as receitas e despesas são reconhecidas no período em que ocorrem.",
      "simple": "O regime de caixa registra o que acontece no momento do gasto, mesmo sem pagamento.",
    },
    "answer": false,
    "explanation": "Incorreto. O regime de caixa reconhece receitas e despesas apenas quando há entrada ou saída de dinheiro."
  },
  
  {
    "id": 81,
    "question": {
      "technical": "A Demonstração de Fluxos de Caixa mostra a movimentação de entradas e saídas de dinheiro em um período.",
      "simple": "O DFC mostra quanto entrou e saiu de dinheiro na empresa.",
    },
    "answer": true,
    "explanation": "Correto. A DFC evidencia as movimentações de caixa em atividades operacionais, de investimento e de financiamento."
  },
  {
    "id": 82,
    "question": {
      "technical": "O passivo circulante corresponde às obrigações que vencem no longo prazo.",
      "simple": "Dívidas que vencem daqui a vários anos são passivo circulante.",
    },
    "answer": false,
    "explanation": "Incorreto. O passivo circulante reúne as dívidas e obrigações com vencimento até o curto prazo (geralmente até 12 meses)."
  },
  {
    "id": 83,
    "question": {
      "technical": "As reservas de lucros fazem parte do patrimônio líquido.",
      "simple": "O dinheiro guardado dos lucros vai para dentro do patrimônio líquido.",
    },
    "answer": true,
    "explanation": "Correto. As reservas de lucros são parcelas do resultado acumulado que a empresa retém para finalidades específicas e integram o patrimônio líquido."
  },
  {
    "id": 84,
    "question": {
      "technical": "O ativo intangível inclui direitos sobre marcas, patentes e softwares.",
      "simple": "Marcas e patentes da empresa são ativos intangíveis.",
    },
    "answer": true,
    "explanation": "Correto. Ativos intangíveis são bens sem existência física, mas com valor econômico, como softwares, marcas e direitos autorais."
  },
  {
    "id": 85,
    "question": {
      "technical": "A receita deve ser reconhecida apenas quando recebida em dinheiro.",
      "simple": "Só se conta receita quando o cliente paga.",
    },
    "answer": false,
    "explanation": "Incorreto. Pelo princípio da competência, a receita deve ser reconhecida no momento em que é gerada, independentemente do pagamento."
  },
  {
    "id": 86,
    "question": {
      "technical": "A depreciação reduz o valor contábil de um bem ao longo de sua vida útil.",
      "simple": "Depreciação significa diminuir o valor de máquinas e equipamentos ao longo do tempo.",
    },
    "answer": true,
    "explanation": "Correto. A depreciação é o reconhecimento da perda de valor dos bens tangíveis com o passar do tempo ou pelo uso."
  },
  {
    "id": 87,
    "question": {
      "technical": "O lançamento de pagamento de salários aumenta o ativo e o passivo.",
      "simple": "Quando paga salários, a empresa ganha mais dinheiro e deve mais.",
    },
    "answer": false,
    "explanation": "Incorreto. O pagamento de salários reduz o ativo (caixa/bancos) e reduz o passivo (salários a pagar)."
  },
  {
    "id": 88,
    "question": {
      "technical": "O custo das mercadorias vendidas (CMV) é uma despesa operacional da empresa.",
      "simple": "O que se gasta para vender os produtos é CMV.",
    },
    "answer": false,
    "explanation": "Incorreto. O CMV é um custo, não uma despesa. Ele representa o valor dos produtos vendidos que saíram do estoque."
  },
  {
    "id": 89,
    "question": {
      "technical": "Os dividendos pagos aos sócios são classificados como despesa da empresa.",
      "simple": "O lucro distribuído aos sócios é uma despesa da empresa.",
    },
    "answer": false,
    "explanation": "Incorreto. Dividendos não são despesas; são distribuição de lucros e reduzem o patrimônio líquido."
  },
  {
    "id": 90,
    "question": {
      "technical": "A conta Caixa faz parte do ativo circulante.",
      "simple": "O dinheiro que a empresa tem guardado é ativo circulante.",
    },
    "answer": true,
    "explanation": "Correto. A conta Caixa está dentro do ativo circulante, pois representa recursos disponíveis imediatamente."
  },

  {
    "id": 91,
    "question": {
      "technical": "O princípio da entidade contábil determina que o patrimônio da empresa deve ser separado do patrimônio dos sócios.",
      "simple": "O dinheiro da empresa não deve se misturar com o dinheiro dos donos.",
    },
    "answer": true,
    "explanation": "Correto. A contabilidade deve tratar a empresa como entidade independente, distinta de seus sócios ou administradores."
  },
  {
    "id": 92,
    "question": {
      "technical": "As despesas antecipadas, como seguros pagos antes do período, são registradas como ativo.",
      "simple": "Quando a empresa paga adiantado um seguro, isso vira um bem no ativo.",
    },
    "answer": true,
    "explanation": "Correto. Despesas antecipadas são reconhecidas como ativo, pois representam um direito de usufruir de serviços futuros."
  },
  {
    "id": 93,
    "question": {
      "technical": "O lançamento de venda a prazo aumenta o ativo e aumenta a receita.",
      "simple": "Quando vende fiado, a empresa ganha receita e aumenta o que tem a receber.",
    },
    "answer": true,
    "explanation": "Correto. A venda a prazo gera direito a receber (ativo) e reconhecimento de receita no resultado."
  },
  {
    "id": 94,
    "question": {
      "technical": "O princípio da prudência orienta registrar receitas prováveis e não reconhecer despesas incertas.",
      "simple": "A regra da prudência diz que pode registrar receitas que ainda não aconteceram, mas não precisa registrar despesas duvidosas.",
    },
    "answer": false,
    "explanation": "Incorreto. Pelo princípio da prudência, deve-se reconhecer todas as despesas prováveis e só registrar receitas quando forem certas."
  },
  {
    "id": 95,
    "question": {
      "technical": "O ativo imobilizado inclui bens destinados à manutenção das atividades da empresa, como máquinas e edifícios.",
      "simple": "Os bens que a empresa usa para funcionar, como prédios e máquinas, ficam no imobilizado.",
    },
    "answer": true,
    "explanation": "Correto. O ativo imobilizado reúne os bens tangíveis utilizados na produção ou na administração da empresa."
  },
  {
    "id": 96,
    "question": {
      "technical": "A conta 'Fornecedores' é classificada no patrimônio líquido.",
      "simple": "O dinheiro que a empresa deve aos fornecedores faz parte do patrimônio líquido.",
    },
    "answer": false,
    "explanation": "Incorreto. A conta 'Fornecedores' é um passivo circulante, pois representa obrigações da empresa."
  },
  {
    "id": 97,
    "question": {
      "technical": "O lucro líquido é calculado subtraindo-se do lucro bruto todas as despesas operacionais, financeiras e impostos.",
      "simple": "O lucro líquido é o que sobra depois de tirar todas as despesas e impostos do lucro bruto.",
    },
    "answer": true,
    "explanation": "Correto. O lucro líquido é o resultado final da empresa após considerar custos, despesas, receitas financeiras e tributos."
  },
  {
    "id": 98,
    "question": {
      "technical": "A provisão para férias de empregados é registrada como ativo circulante.",
      "simple": "O valor guardado para férias dos empregados fica no ativo.",
    },
    "answer": false,
    "explanation": "Incorreto. A provisão para férias é registrada como passivo, pois representa uma obrigação futura da empresa."
  },
  {
    "id": 99,
    "question": {
      "technical": "A Demonstração de Resultados mostra a evolução do patrimônio líquido durante o exercício.",
      "simple": "O relatório de lucros e perdas mostra como o patrimônio da empresa mudou durante o ano.",
    },
    "answer": false,
    "explanation": "Incorreto. A Demonstração de Resultados mostra receitas e despesas do período. A evolução do patrimônio líquido aparece na DMPL."
  },
  {
    "id": 100,
    "question": {
      "technical": "O método PEPS (Primeiro a Entrar, Primeiro a Sair) considera que os estoques mais antigos são vendidos primeiro.",
      "simple": "No método PEPS, os produtos que entraram primeiro são os primeiros a serem vendidos.",
    },
    "answer": true,
    "explanation": "Correto. O método PEPS assume que os estoques mais antigos são baixados antes, o que impacta o custo das mercadorias vendidas."
  },
 
  {
    "id": 101,
    "question": {
      "technical": "O método UEPS (Último a Entrar, Primeiro a Sair) considera que os estoques mais recentes são vendidos primeiro.",
      "simple": "No UEPS, os produtos que entraram por último são os primeiros a sair.",
    },
    "answer": true,
    "explanation": "Correto. O método UEPS assume que as últimas unidades compradas são as primeiras a serem vendidas, influenciando no custo do estoque final."
  },
  {
    "id": 102,
    "question": {
      "technical": "A conta de Caixa deve sempre ter saldo credor.",
      "simple": "O dinheiro da empresa em caixa deve ficar registrado como um valor negativo (credor).",
    },
    "answer": false,
    "explanation": "Incorreto. A conta Caixa é um ativo e, portanto, deve ter saldo devedor."
  },
  {
    "id": 103,
    "question": {
      "technical": "O princípio da continuidade pressupõe que a empresa continuará em operação no futuro previsível.",
      "simple": "A contabilidade considera que a empresa vai continuar funcionando normalmente no futuro.",
    },
    "answer": true,
    "explanation": "Correto. A contabilidade é feita considerando que a empresa seguirá em atividade, salvo evidências contrárias."
  },
  {
    "id": 104,
    "question": {
      "technical": "Descontos concedidos a clientes são considerados receitas financeiras.",
      "simple": "Quando a empresa dá desconto ao cliente, isso aumenta as receitas financeiras.",
    },
    "answer": false,
    "explanation": "Incorreto. Descontos concedidos reduzem a receita bruta de vendas, não constituem receitas financeiras."
  },
  {
    "id": 105,
    "question": {
      "technical": "A conta 'Salários a Pagar' é um passivo circulante.",
      "simple": "O valor que a empresa deve aos empregados é registrado como dívida de curto prazo.",
    },
    "answer": true,
    "explanation": "Correto. 'Salários a Pagar' representa obrigações trabalhistas de curto prazo, classificadas como passivo circulante."
  },
  {
    "id": 106,
    "question": {
      "technical": "O patrimônio líquido representa os bens que a empresa possui.",
      "simple": "O patrimônio líquido é igual aos bens e direitos da empresa.",
    },
    "answer": false,
    "explanation": "Incorreto. O patrimônio líquido corresponde à diferença entre ativos e passivos, ou seja, o valor residual pertencente aos sócios."
  },
  {
    "id": 107,
    "question": {
      "technical": "As receitas financeiras incluem rendimentos de aplicações financeiras.",
      "simple": "Os ganhos com aplicações no banco entram como receitas financeiras.",
    },
    "answer": true,
    "explanation": "Correto. Juros recebidos e rendimentos de aplicações são classificados como receitas financeiras."
  },
  {
    "id": 108,
    "question": {
      "technical": "As despesas financeiras são registradas no ativo.",
      "simple": "Os gastos com juros e encargos ficam no ativo.",
    },
    "answer": false,
    "explanation": "Incorreto. Despesas financeiras são registradas no resultado como redução do lucro."
  },
  {
    "id": 109,
    "question": {
      "technical": "O princípio da oportunidade exige que os fatos contábeis sejam reconhecidos no momento em que ocorrem.",
      "simple": "A contabilidade deve registrar os acontecimentos na hora em que eles acontecem.",
    },
    "answer": true,
    "explanation": "Correto. O princípio da oportunidade garante registros tempestivos e íntegros."
  },
  {
    "id": 110,
    "question": {
      "technical": "O valor residual de um ativo é o mesmo que sua depreciação acumulada.",
      "simple": "O valor que sobra de um bem depois do uso é igual ao que já foi depreciado.",
    },
    "answer": false,
    "explanation": "Incorreto. Valor residual é o valor esperado ao final da vida útil, diferente da depreciação acumulada."
  },

  {
    "id": 111,
    "question": {
      "technical": "As reservas de lucros fazem parte do patrimônio líquido.",
      "simple": "O dinheiro que a empresa guarda de lucros faz parte do patrimônio líquido.",
    },
    "answer": true,
    "explanation": "Correto. As reservas de lucros são contas do patrimônio líquido, compostas a partir da destinação do resultado."
  },
  {
    "id": 112,
    "question": {
      "technical": "A Demonstração do Fluxo de Caixa (DFC) mostra apenas as receitas e despesas da empresa.",
      "simple": "O relatório de fluxo de caixa só mostra quanto entrou e saiu de dinheiro com vendas e despesas.",
    },
    "answer": false,
    "explanation": "Incorreto. A DFC mostra entradas e saídas de caixa classificadas em atividades operacionais, de investimento e de financiamento."
  },
  {
    "id": 113,
    "question": {
      "technical": "O custo das mercadorias vendidas (CMV) é calculado a partir dos estoques iniciais, compras e estoques finais.",
      "simple": "Para saber o custo do que foi vendido, usa-se o estoque inicial, somam-se as compras e subtraem-se os estoques finais.",
    },
    "answer": true,
    "explanation": "Correto. A fórmula do CMV é: Estoque inicial + Compras - Estoque final."
  },
  {
    "id": 114,
    "question": {
      "technical": "A demonstração das mutações do patrimônio líquido (DMPL) evidencia as mudanças ocorridas no passivo circulante.",
      "simple": "O relatório da DMPL mostra como mudaram as dívidas de curto prazo da empresa.",
    },
    "answer": false,
    "explanation": "Incorreto. A DMPL mostra as alterações ocorridas no patrimônio líquido, como reservas, lucros acumulados e dividendos."
  },
  {
    "id": 115,
    "question": {
      "technical": "O princípio da materialidade considera relevantes apenas informações que possam influenciar a decisão dos usuários.",
      "simple": "A contabilidade só destaca informações que realmente importam para quem usa os relatórios.",
    },
    "answer": true,
    "explanation": "Correto. Informações irrelevantes ou de pequeno valor não precisam ser destacadas separadamente nos relatórios."
  },
  {
    "id": 116,
    "question": {
      "technical": "O lançamento de depreciação reduz o ativo imobilizado e aumenta a despesa.",
      "simple": "Quando se registra a depreciação, o valor do bem diminui e é lançado como gasto.",
    },
    "answer": true,
    "explanation": "Correto. A depreciação é uma despesa registrada no resultado e reduz o valor contábil do ativo imobilizado."
  },
  {
    "id": 117,
    "question": {
      "technical": "As obrigações trabalhistas como INSS a recolher são classificadas como ativo circulante.",
      "simple": "O valor que a empresa deve de INSS entra como um bem no ativo.",
    },
    "answer": false,
    "explanation": "Incorreto. Obrigações trabalhistas são passivos circulantes, pois representam dívidas da empresa."
  },
  {
    "id": 118,
    "question": {
      "technical": "A equivalência patrimonial é usada para avaliar investimentos em controladas e coligadas.",
      "simple": "Quando a empresa tem participação em outra, usa-se a equivalência patrimonial para avaliar esse investimento.",
    },
    "answer": true,
    "explanation": "Correto. O método de equivalência patrimonial ajusta o valor do investimento conforme o desempenho da investida."
  },
  {
    "id": 119,
    "question": {
      "technical": "Os dividendos obrigatórios a pagar são classificados no patrimônio líquido.",
      "simple": "Os dividendos que a empresa precisa pagar ficam no patrimônio líquido.",
    },
    "answer": false,
    "explanation": "Incorreto. Dividendos a pagar são obrigações da empresa e, portanto, registrados como passivo circulante."
  },
  {
    "id": 120,
    "question": {
      "technical": "A conta 'Capital Social Subscrito a Integralizar' representa um direito da empresa contra os sócios.",
      "simple": "O capital que os donos prometeram colocar na empresa, mas ainda não colocaram, é um direito da empresa.",
    },
    "answer": true,
    "explanation": "Correto. O capital subscrito e não integralizado é registrado como ativo a receber dos sócios."
  },
  {
    id: 121,
    question: {
      technical: "A Demonstração do Resultado do Exercício (DRE) evidencia o desempenho econômico de uma empresa em determinado período.",
      simple: "A DRE mostra se a empresa teve lucro ou prejuízo em certo período.",
    },
    answer: true,
    explanation: "Correto. A DRE apresenta receitas, custos e despesas, resultando no lucro ou prejuízo do exercício.",
  },
  {
    id: 122,
    question: {
      technical: "Os custos fixos variam proporcionalmente ao volume de produção.",
      simple: "Custos fixos mudam de valor conforme a quantidade produzida.",
    },
    answer: false,
    explanation: "Incorreto. Custos fixos não se alteram com o volume produzido, como aluguel ou salário administrativo.",
  },
  {
    id: 123,
    question: {
      technical: "O regime de competência determina que as receitas e despesas devem ser reconhecidas quando incorridas, independentemente do pagamento.",
      simple: "Na contabilidade, registra-se receita ou despesa quando acontece, e não quando se paga.",
    },
    answer: true,
    explanation: "Correto. O regime de competência reconhece receitas e despesas no período em que ocorrem, não quando há entrada ou saída de dinheiro.",
  },
  {
    id: 124,
    question: {
      technical: "A Demonstração de Fluxo de Caixa substitui a Demonstração de Resultado do Exercício.",
      simple: "O fluxo de caixa pode ser usado no lugar da DRE.",
    },
    answer: false,
    explanation: "Incorreto. As duas demonstrações são complementares: a DRE mostra o desempenho econômico e o fluxo de caixa evidencia a movimentação financeira.",
  },
  {
    id: 125,
    question: {
      technical: "A depreciação representa a perda de valor dos ativos imobilizados ao longo do tempo.",
      simple: "A depreciação mostra quanto um bem perde de valor com o uso e o tempo.",
    },
    answer: true,
    explanation: "Correto. Depreciação é o reconhecimento contábil da redução de valor de bens como máquinas, veículos e equipamentos.",
  },
  {
    id: 126,
    question: {
      technical: "O ativo diferido é um grupo do balanço patrimonial que ainda está em vigor segundo a legislação brasileira.",
      simple: "As empresas ainda usam 'ativo diferido' no balanço.",
    },
    answer: false,
    explanation: "Incorreto. O ativo diferido foi extinto pela Lei 11.941/2009. Gastos antes classificados assim foram realocados para intangível ou resultado.",
  },
  {
    id: 127,
    question: {
      technical: "As reservas de lucros são parcelas do lucro líquido destinadas a finalidades específicas definidas em lei ou estatuto.",
      simple: "Reservas de lucro são partes do lucro guardadas para usos definidos.",
    },
    answer: true,
    explanation: "Correto. Reservas podem ser legais, estatutárias ou específicas, servindo para fortalecer a empresa ou cumprir exigências legais.",
  },
  {
    id: 128,
    question: {
      technical: "Dividendos obrigatórios devem ser pagos independentemente da existência de lucros acumulados ou reservas disponíveis.",
      simple: "A empresa tem que pagar dividendos mesmo sem lucro ou reservas.",
    },
    answer: false,
    explanation: "Incorreto. O pagamento de dividendos depende da existência de lucros ou reservas de lucros. Sem isso, não é possível distribuir.",
  },
  {
    id: 129,
    question: {
      technical: "O Patrimônio Líquido corresponde à diferença entre o Ativo e o Passivo de uma empresa.",
      simple: "Patrimônio Líquido é o que sobra dos bens depois de pagar as dívidas.",
    },
    answer: true,
    explanation: "Correto. O Patrimônio Líquido representa os recursos próprios dos sócios, sendo Ativo menos Passivo Exigível.",
  },
  {
    id: 130,
    question: {
      technical: "A auditoria independente é obrigatória para todas as empresas de pequeno porte.",
      simple: "Toda empresa pequena precisa ter auditoria independente.",
    },
    answer: false,
    explanation: "Incorreto. Auditoria independente é obrigatória apenas para empresas de grande porte ou companhias abertas, conforme a legislação.",
  },
  {
    id: 131,
    question: {
      technical: "O balanço patrimonial apresenta a posição financeira e patrimonial da empresa em uma data específica.",
      simple: "O balanço mostra quanto a empresa tem e deve em um dia específico.",
    },
    answer: true,
    explanation: "Correto. O balanço patrimonial é uma fotografia da situação financeira da empresa em determinada data.",
  },
  {
    id: 132,
    question: {
      technical: "As receitas antecipadas recebidas pela empresa devem ser reconhecidas imediatamente como receita no resultado.",
      simple: "Se a empresa recebe adiantado, isso já vira receita.",
    },
    answer: false,
    explanation: "Incorreto. Receitas antecipadas devem ser registradas como passivo até que o serviço ou produto seja entregue.",
  },
  {
    id: 133,
    question: {
      technical: "O conceito de competência é aplicado tanto às receitas quanto às despesas.",
      simple: "O regime de competência vale para receitas e também para despesas.",
    },
    answer: true,
    explanation: "Correto. O regime de competência assegura que receitas e despesas sejam reconhecidas no período em que ocorrem, independentemente do pagamento.",
  },
  {
    id: 134,
    question: {
      technical: "As provisões são obrigações certas e de valor já conhecido.",
      simple: "Provisão é uma dívida que a empresa já sabe exatamente quanto é.",
    },
    answer: false,
    explanation: "Incorreto. Provisões são reconhecidas quando há obrigação presente, mas com valor ou prazo incertos, como provisão para contingências.",
  },
  {
    id: 135,
    question: {
      technical: "O custo da mercadoria vendida (CMV) é calculado subtraindo-se do estoque inicial as compras realizadas no período.",
      simple: "CMV é o estoque inicial menos as compras.",
    },
    answer: false,
    explanation: "Incorreto. A fórmula correta é: CMV = Estoque Inicial + Compras – Estoque Final.",
  },
  {
    id: 136,
    question: {
      technical: "A contabilidade de custos serve exclusivamente para fins fiscais.",
      simple: "Contabilidade de custos existe apenas para pagar impostos.",
    },
    answer: false,
    explanation: "Incorreto. A contabilidade de custos auxilia na gestão, controle e tomada de decisão, além de atender aspectos fiscais.",
  },
  {
    id: 137,
    question: {
      technical: "As demonstrações contábeis obrigatórias incluem o Balanço Patrimonial, a DRE e a Demonstração de Fluxo de Caixa.",
      simple: "As principais demonstrações obrigatórias são o Balanço, a DRE e o Fluxo de Caixa.",
    },
    answer: true,
    explanation: "Correto. A legislação brasileira exige a apresentação de diversas demonstrações, incluindo BP, DRE e DFC, entre outras.",
  },
  {
    id: 138,
    question: {
      technical: "O intangível é um ativo que não possui substância física, mas gera benefícios futuros para a entidade.",
      simple: "Ativos intangíveis não têm forma física, mas trazem valor para a empresa.",
    },
    answer: true,
    explanation: "Correto. Exemplos de intangíveis são marcas, patentes e softwares.",
  },
  {
    id: 139,
    question: {
      technical: "A receita líquida é obtida subtraindo-se da receita bruta as deduções, impostos sobre vendas e devoluções.",
      simple: "Receita líquida é a receita bruta menos impostos e devoluções.",
    },
    answer: true,
    explanation: "Correto. Receita líquida considera a receita bruta menos as deduções, descontos e impostos incidentes sobre vendas.",
  },
  {
    id: 140,
    question: {
      technical: "O ativo circulante compreende os bens e direitos que a empresa pretende realizar em até cinco anos.",
      simple: "Ativo circulante são bens que viram dinheiro em até cinco anos.",
    },
    answer: false,
    explanation: "Incorreto. O ativo circulante reúne bens e direitos realizáveis no máximo em até doze meses.",
  },
  {
  id: 141,
  question: {
    technical: "A depreciação acumulada é classificada como conta redutora do ativo imobilizado.",
    simple: "A depreciação acumulada diminui o valor do imobilizado no balanço.",
  },
  answer: true,
  explanation: "Correto. A depreciação acumulada reduz o valor contábil do ativo imobilizado, representando o desgaste já apropriado.",
},
{
  id: 142,
  question: {
    technical: "O capital social representa os recursos aplicados pelos sócios ou acionistas na empresa.",
    simple: "Capital social é o dinheiro que os donos colocaram na empresa.",
  },
  answer: true,
  explanation: "Correto. O capital social corresponde ao valor investido pelos sócios para iniciar ou ampliar as atividades da empresa.",
},
{
  id: 143,
  question: {
    technical: "Dividendos a pagar são classificados como ativo circulante.",
    simple: "Dividendos que a empresa ainda vai pagar ficam no ativo circulante.",
  },
  answer: false,
  explanation: "Incorreto. Dividendos a pagar representam obrigação da empresa e, portanto, são registrados no passivo circulante.",
},
{
  id: 144,
  question: {
    technical: "O princípio da continuidade pressupõe que a entidade continuará em operação no futuro previsível.",
    simple: "Esse princípio assume que a empresa vai continuar funcionando no futuro.",
  },
  answer: true,
  explanation: "Correto. A continuidade é um dos princípios fundamentais da contabilidade, garantindo que os registros considerem a empresa em funcionamento.",
},
{
  id: 145,
  question: {
    technical: "O lucro bruto é obtido subtraindo-se as despesas operacionais da receita líquida.",
    simple: "Lucro bruto é a receita líquida menos as despesas da empresa.",
  },
  answer: false,
  explanation: "Incorreto. Lucro bruto = Receita líquida – Custo das mercadorias vendidas. As despesas operacionais são consideradas depois.",
},
{
  id: 146,
  question: {
    technical: "As reservas de lucros fazem parte do patrimônio líquido.",
    simple: "Reservas de lucros ficam no patrimônio líquido.",
  },
  answer: true,
  explanation: "Correto. Reservas de lucros representam parte do lucro acumulado destinado a finalidades específicas dentro do patrimônio líquido.",
},
{
  id: 147,
  question: {
    technical: "O princípio da prudência orienta o reconhecimento antecipado das receitas e o adiamento das despesas.",
    simple: "Segundo a prudência, receitas vêm antes e despesas ficam para depois.",
  },
  answer: false,
  explanation: "Incorreto. O princípio da prudência determina que se reconheçam as despesas e perdas o quanto antes, e as receitas somente quando realizadas.",
},
{
  id: 148,
  question: {
    technical: "O ativo intangível deve ser amortizado ao longo de sua vida útil estimada.",
    simple: "Ativos intangíveis como marcas e patentes são amortizados com o tempo.",
  },
  answer: true,
  explanation: "Correto. Intangíveis com vida útil definida devem ser amortizados, distribuindo o valor ao longo de sua utilização.",
},
{
  id: 149,
  question: {
    technical: "As notas explicativas fazem parte das demonstrações contábeis obrigatórias.",
    simple: "Notas explicativas também são obrigatórias junto com as demonstrações.",
  },
  answer: true,
  explanation: "Correto. Notas explicativas são essenciais para detalhar informações relevantes e complementar as demonstrações.",
},
{
  id: 150,
  question: {
    technical: "O fluxo de caixa operacional mede as entradas e saídas de caixa relacionadas às atividades de financiamento da empresa.",
    simple: "Fluxo operacional mede entradas e saídas ligadas a empréstimos e financiamentos.",
  },
  answer: false,
  explanation: "Incorreto. Fluxo de caixa operacional refere-se às atividades principais da empresa, como vendas e pagamentos a fornecedores. Financiamentos fazem parte do fluxo de caixa de financiamento.",
},
{
  id: 151,
  question: {
    technical: "O princípio da competência determina que as receitas e despesas devem ser reconhecidas no período em que ocorrem, independentemente do recebimento ou pagamento.",
    simple: "Competência significa que receitas e despesas são registradas no período em que acontecem, não quando entra ou sai o dinheiro.",
  },
  answer: true,
  explanation: "Correto. Esse princípio assegura que as demonstrações reflitam a realidade econômica, e não apenas os fluxos de caixa.",
},
{
  id: 152,
  question: {
    technical: "As contas de natureza credora aumentam com lançamentos a débito.",
    simple: "Contas de crédito aumentam quando são debitadas.",
  },
  answer: false,
  explanation: "Incorreto. Contas de natureza credora (como receitas e passivos) aumentam com créditos e diminuem com débitos.",
},
{
  id: 153,
  question: {
    technical: "O ativo não circulante inclui investimentos, imobilizado, intangível e outros ativos de longo prazo.",
    simple: "No ativo não circulante ficam investimentos, bens fixos e intangíveis.",
  },
  answer: true,
  explanation: "Correto. O ativo não circulante abrange todos os bens e direitos realizáveis após o ciclo operacional ou além de 12 meses.",
},
{
  id: 154,
  question: {
    technical: "A demonstração de mutações do patrimônio líquido (DMPL) evidencia as alterações nas contas que compõem o patrimônio líquido.",
    simple: "A DMPL mostra como mudaram as contas do patrimônio líquido.",
  },
  answer: true,
  explanation: "Correto. A DMPL detalha movimentações como lucros, reservas, dividendos e ajustes de avaliação patrimonial.",
},
{
  id: 155,
  question: {
    technical: "O reconhecimento de provisões independe de estimativas, pois sempre há certeza do valor a ser pago.",
    simple: "Não é preciso estimar provisões, porque o valor é sempre certo.",
  },
  answer: false,
  explanation: "Incorreto. Provisões exigem estimativas, já que o valor ou prazo podem ser incertos.",
},
{
  id: 156,
  question: {
    technical: "As despesas financeiras representam custos relacionados à captação de recursos, como juros de empréstimos.",
    simple: "Despesas financeiras são os juros pagos por empréstimos.",
  },
  answer: true,
  explanation: "Correto. Incluem juros, encargos e outros custos associados à obtenção de capital de terceiros.",
},
{
  id: 157,
  question: {
    technical: "As receitas operacionais não incluem ganhos obtidos com a atividade principal da empresa.",
    simple: "Receitas operacionais não têm relação com a atividade principal.",
  },
  answer: false,
  explanation: "Incorreto. Receitas operacionais são justamente aquelas ligadas à atividade principal da empresa, como vendas.",
},
{
  id: 158,
  question: {
    technical: "O patrimônio líquido pode assumir saldo negativo em situações de prejuízos acumulados superiores ao capital próprio.",
    simple: "Se a empresa acumula muito prejuízo, o patrimônio líquido pode ficar negativo.",
  },
  answer: true,
  explanation: "Correto. Isso ocorre quando os prejuízos acumulados superam os valores de capital e reservas.",
},
{
  id: 159,
  question: {
    technical: "As obrigações trabalhistas e tributárias a pagar são classificadas no ativo circulante.",
    simple: "Salários e impostos a pagar ficam no ativo circulante.",
  },
  answer: false,
  explanation: "Incorreto. Obrigações trabalhistas e tributárias representam dívidas da empresa e são classificadas no passivo circulante.",
},
{
  id: 160,
  question: {
    technical: "A equivalência patrimonial é um método de avaliação de investimentos em coligadas e controladas.",
    simple: "Equivalência patrimonial serve para avaliar investimentos em empresas ligadas.",
  },
  answer: true,
  explanation: "Correto. Esse método ajusta o valor do investimento conforme a variação do patrimônio líquido da investida.",
},


  



];