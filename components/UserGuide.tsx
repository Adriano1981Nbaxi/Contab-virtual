import React from 'react';

const UserGuide: React.FC = () => {
  return (
    <div>
      <h3 className="text-lg font-medium mb-3 text-gray-800">Guia Rápido da Aplicação</h3>
      
      <div className="space-y-4 text-sm text-gray-700">
        <details className="p-4 bg-gray-50 rounded-lg border border-gray-200" open>
          <summary className="font-semibold text-gray-800 cursor-pointer">Como Funciona o Modo de Prática</summary>
          <div className="mt-2 space-y-3">
             <p><b>1. Entenda o Cenário:</b> Leia a descrição da operação. Use o seletor "Fácil/Técnico" para ajustar a linguagem. Se precisar, peça uma dica ao Tutor AI (recurso Premium).</p>
             <p><b>2. Faça o Lançamento:</b> Use o formulário "Novo Lançamento" para registar a operação. Lembre-se: Débitos = Créditos!</p>
             <p><b>3. Analise os Resultados:</b> Veja o impacto do seu lançamento em tempo real nas abas "Balancete", "Resultados" e "Balanço".</p>
             <p><b>4. Avance:</b> Clique em "Próximo Cenário" para um novo desafio.</p>
          </div>
        </details>

        <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <summary className="font-semibold text-gray-800 cursor-pointer">Como Funciona o Modo de Trabalho Real</summary>
           <div className="mt-2 space-y-3">
             <p>Este modo transforma a aplicação numa ferramenta de gestão. Não há cenários; você está no controlo. Use as abas para gerir a sua empresa:</p>
             <p><b>Faturação:</b> Emita faturas profissionais que geram lançamentos contabilísticos automaticamente.</p>
             <p><b>Salários:</b> Processe a folha salarial com cálculos de impostos (IRT) e contribuições (INSS) baseados na lei angolana.</p>
             <p><b>Funcionários:</b> Mantenha um registo dos seus funcionários e receba alertas sobre a validade dos seus documentos.</p>
             <p><b>Relatórios Fiscais:</b> Tenha uma visão em tempo real dos impostos a pagar.</p>
          </div>
        </details>

        <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <summary className="font-semibold text-gray-800 cursor-pointer">Ferramentas de Estudo</summary>
           <div className="mt-2 space-y-3">
             <p><b>Quiz Rápido:</b> Teste os seus conhecimentos teóricos com perguntas de Verdadeiro ou Falso. Use o seletor "Fácil/Técnico" para entender melhor as perguntas.</p>
             <p><b>Biblioteca de Documentos:</b> Familiarize-se com documentos contabilísticos reais, como faturas e tabelas de impostos.</p>
             <p><b>Plano de Contas Interativo:</b> Pesquise qualquer conta para ver uma definição técnica e uma explicação simples.</p>
             <p><b>Estudos de Viabilidade:</b> Planeie um novo negócio com o nosso assistente passo-a-passo e gere um relatório profissional com a ajuda da IA (recurso Premium).</p>
          </div>
        </details>
        
        <details className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <summary className="font-semibold text-gray-800 cursor-pointer">Gestão da Conta e Publicidade</summary>
           <div className="mt-2 space-y-3">
             <p><b>Meu Perfil:</b> No menu do utilizador (canto superior direito), pode aceder à sua página de perfil para alterar a sua password ou gerir a sua subscrição.</p>
             <p><b>Oportunidades e Parceiros:</b> Na versão gratuita, o Dashboard pode exibir oportunidades relevantes de parceiros. Para uma experiência sem anúncios, considere fazer o upgrade para o plano Premium.</p>
          </div>
        </details>

      </div>
    </div>
  );
};

export default UserGuide;
