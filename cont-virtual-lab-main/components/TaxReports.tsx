import React from 'react';
// FIX: Corrected import path for types
import type { Account } from '../types';

interface TaxReportsProps {
  accounts: Account[];
}

const formatCurrency = (value: number) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);

const TaxCard: React.FC<{ title: string; value: number; description: string }> = ({ title, value, description }) => (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-500">{title}</h4>
        <p className="text-2xl font-bold text-primary-800 font-mono my-1">{formatCurrency(value)}</p>
        <p className="text-xs text-gray-500">{description}</p>
    </div>
);


const TaxReports: React.FC<TaxReportsProps> = ({ accounts }) => {
    const getAccountBalance = (id: string) => accounts.find(a => a.id === id)?.balance || 0;

    const ivaPayable = getAccountBalance('241'); // Estado - IVA Liquidado
    const irtPayable = getAccountBalance('242'); // Estado - IRT a Pagar
    const inssPayable = getAccountBalance('243'); // Estado - Segurança Social a Pagar

    return (
        <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Resumo de Impostos a Pagar</h3>
            <p className="text-sm text-gray-600 mb-6">Esta é uma estimativa em tempo real com base nos seus lançamentos. Consulte sempre um contabilista certificado para a entrega final das suas obrigações.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TaxCard 
                    title="IVA (Imposto sobre Valor Acrescentado)"
                    value={ivaPayable}
                    description="Saldo entre o IVA liquidado nas suas vendas e o IVA suportado nas suas compras (a implementar)."
                />
                <TaxCard 
                    title="IRT (Imposto sobre o Rendimento do Trabalho)"
                    value={irtPayable}
                    description="Total de IRT retido nos salários dos funcionários, a ser entregue ao Estado."
                />
                 <TaxCard 
                    title="INSS (Segurança Social)"
                    value={inssPayable}
                    description="Soma das contribuições dos funcionários (3%) e da empresa (8%) a ser entregue ao INSS."
                />
            </div>
        </div>
    );
};

export default TaxReports;