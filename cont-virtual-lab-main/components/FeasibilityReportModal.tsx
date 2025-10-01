import React from 'react';
// FIX: Corrected import path for types
import type { FeasibilityStudy } from '../types';

interface FeasibilityReportModalProps {
  study: FeasibilityStudy;
  onClose: () => void;
}

const formatCurrency = (value: number = 0) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);

const ReportSection: React.FC<{ title: string, content?: string | number, isCurrency?: boolean }> = ({ title, content, isCurrency }) => (
    <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
        <dt className="text-sm font-medium text-gray-500">{title}</dt>
        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{isCurrency ? formatCurrency(content as number) : content || 'N/A'}</dd>
    </div>
);

const FeasibilityReportModal: React.FC<FeasibilityReportModalProps> = ({ study, onClose }) => {
    const { data } = study;
    const reportDate = new Date().toLocaleDateString('pt-AO', { day: '2-digit', month: 'long', year: 'numeric' });
    const location = data.projectLocation || 'Luanda';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 print:p-0 print:bg-white">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col print:shadow-none print:rounded-none print:h-auto print:max-h-none">
        <div className="p-4 border-b flex justify-between items-center print:hidden">
          <h2 className="text-lg font-semibold">Relatório de Viabilidade: {study.projectName}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto" id="printable-report">
            <div className="text-center mb-8">
                <h1 className="text-2xl font-bold text-gray-800">{study.projectName}</h1>
                <p className="text-md text-gray-600">Estudo de Viabilidade de Negócio</p>
            </div>
            {/* AI Analysis Section */}
            <div className="bg-primary-50 p-4 rounded-lg border border-primary-200 mb-6">
                <h3 className="text-lg font-semibold text-primary-800">Resumo da Análise (IA)</h3>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                    <div>
                        <p className="text-sm text-primary-700">Recomendação</p>
                        <p className="text-xl font-bold text-primary-900">{data.recommendation}</p>
                    </div>
                    <div>
                        <p className="text-sm text-primary-700">Pontuação de Confiança</p>
                        <p className="text-xl font-bold text-primary-900">{data.confidenceScore}%</p>
                    </div>
                </div>
                <div className="mt-4">
                     <p className="text-sm font-medium text-primary-800">Análise Detalhada:</p>
                     <p className="text-sm text-primary-900 whitespace-pre-wrap mt-1">{data.analysis}</p>
                </div>
            </div>

            {/* Data Provided Section */}
            <div>
                 <h3 className="text-lg font-medium leading-6 text-gray-900">Dados Fornecidos</h3>
                 <p className="mt-1 max-w-2xl text-sm text-gray-500">Este relatório foi gerado com base nas seguintes informações.</p>
            </div>
            <div className="mt-5 border-t border-gray-200">
                <dl className="divide-y divide-gray-200">
                    <ReportSection title="Descrição do Projeto" content={data.projectDescription} />
                    <ReportSection title="Investimento Inicial" content={data.financialProjections?.initialInvestment} isCurrency />
                    <ReportSection title="Receita Mensal Estimada" content={data.financialProjections?.monthlyRevenue} isCurrency />
                    <ReportSection title="Despesas Mensais Estimadas" content={data.financialProjections?.monthlyExpenses} isCurrency />
                </dl>
            </div>

            {/* Signature Section */}
            <div className="mt-16 pt-8 text-center">
                 <p className="text-sm text-gray-600">{location}, {reportDate}</p>
                 <div className="mt-12 w-3/4 mx-auto border-b border-gray-400"></div>
                 <p className="mt-2 text-sm font-medium text-gray-700">Assinatura do Empreendedor</p>
            </div>
        </div>
        <div className="p-4 border-t text-right space-x-2 print:hidden">
            <button onClick={() => window.print()} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Imprimir / Guardar PDF</button>
            <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700">Fechar</button>
        </div>
      </div>
    </div>
  );
};

export default FeasibilityReportModal;