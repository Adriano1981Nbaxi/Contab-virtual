// FIX: Corrected import path for types
import type { Document } from './types';

export const sampleDocuments: Document[] = [
  { id: 'doc1', title: 'Fatura de Venda #001', type: 'invoice', date: '2023-10-01', content: 'Fatura para a venda de 10 unidades do Produto A.' },
  { id: 'doc2', title: 'Recibo de Pagamento de Renda', type: 'receipt', date: '2023-10-05', content: 'Recibo referente ao pagamento da renda do escritório.' },
  { id: 'doc3', title: 'Contrato de Prestação de Serviços', type: 'contract', date: '2023-09-15', content: 'Contrato com o cliente B para serviços de consultoria.' },
  {
    id: 'doc_inss_table',
    title: 'Tabela de Contribuições INSS (Segurança Social)',
    type: 'fiscal_table',
    date: '2024-01-01',
    content: `As contribuições para a Segurança Social em Angola (INSS) incidem sobre a remuneração mensal bruta dos trabalhadores por conta de outrem.

As taxas são aplicadas da seguinte forma:
- Taxa do Trabalhador: 3% sobre o salário bruto.
- Taxa da Entidade Empregadora: 8% sobre o salário bruto.

Exemplo: Para um salário bruto de 100,000 AOA, o desconto do trabalhador é de 3,000 AOA, e a contribuição da empresa é de 8,000 AOA, totalizando 11,000 AOA entregues ao INSS.`
  },
  {
    id: 'doc_irt_table',
    title: 'Tabela de Retenção na Fonte de IRT (Grupo A)',
    type: 'fiscal_table',
    date: '2024-01-01',
    content: `O Imposto sobre o Rendimento do Trabalho (IRT) para trabalhadores por conta de outrem (Grupo A) é calculado com base em escalões de rendimento progressivos, após a dedução da contribuição para a Segurança Social (3%).

Tabela de Escalões (valores em AOA):
----------------------------------------------------------------------
Rendimento Coletável Mensal         | Taxa           | Parcela a Abater
----------------------------------------------------------------------
Até 70.000                          | Isento         | 0
De 70.001 a 100.000                 | 10%            | 7.000
De 100.001 a 150.000                | 13%            | 10.000
De 150.001 a 200.000                | 16%            | 14.500
De 200.001 a 300.000                | 18%            | 18.500
De 300.001 a 500.000                | 19%            | 21.500
De 500.001 a 1.000.000              | 20%            | 26.500
De 1.000.001 a 1.500.000            | 21%            | 36.500
De 1.500.001 a 2.000.000            | 22%            | 51.500
De 2.000.001 a 2.500.000            | 23%            | 71.500
Mais de 2.500.000                   | 25%            | 121.500
----------------------------------------------------------------------

Fórmula de Cálculo: (Rendimento Coletável * Taxa) - Parcela a Abater

Nota: O 'Rendimento Coletável' é o Salário Bruto menos a contribuição de 3% para o INSS.`
  }
];