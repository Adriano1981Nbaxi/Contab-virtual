import React, { useState, useMemo } from 'react';
// FIX: Corrected import path for types
import type { Company, JournalEntryLine, PayrollBreakdown } from '../types';
// FIX: Corrected import path for payrollCalculations
import { calculatePayroll } from '../payrollCalculations';

interface PayrollProps {
    company: Company;
    onUpdateCompany: (company: Company) => void;
    addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

const formatCurrency = (value: number) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);

const Payroll: React.FC<PayrollProps> = ({ company, onUpdateCompany, addNotification }) => {
    const [grossSalary, setGrossSalary] = useState('');
    const [breakdown, setBreakdown] = useState<PayrollBreakdown | null>(null);

    const handleCalculate = () => {
        const salary = parseFloat(grossSalary);
        if (isNaN(salary) || salary <= 0) {
            addNotification("Por favor, insira um valor de salário bruto válido.", 'error');
            return;
        }
        setBreakdown(calculatePayroll(salary));
    };

    const handleProcessPayroll = () => {
        if (!breakdown) {
            addNotification("Calcule a folha salarial antes de processar.", 'error');
            return;
        }

        const {
            grossSalary, christmasAllowance, vacationAllowance, netSalary,
            irt, inssEmployee, inssEmployer
        } = breakdown;

        const journalLines: JournalEntryLine[] = [
            // Debits (Expenses)
            { accountId: '521', type: 'debit', amount: grossSalary },
            { accountId: '525', type: 'debit', amount: christmasAllowance + vacationAllowance },
            { accountId: '524', type: 'debit', amount: inssEmployer },
            // Credits (Liabilities)
            { accountId: '251', type: 'credit', amount: netSalary },
            { accountId: '242', type: 'credit', amount: irt },
            { accountId: '243', type: 'credit', amount: inssEmployee + inssEmployer },
        ];
        
        const newEntry = {
            id: company.journalEntries.length + 1,
            date: new Date().toLocaleDateString('pt-AO'),
            description: `Processamento salarial do mês (Bruto: ${formatCurrency(grossSalary)})`,
            lines: journalLines,
        };

        const updatedAccounts = JSON.parse(JSON.stringify(company.chartOfAccounts));
        newEntry.lines.forEach(line => {
            const account = updatedAccounts.find((acc: any) => acc.id === line.accountId);
            if (account) {
                if (line.type === 'debit') {
                    if (['Asset', 'Expense'].includes(account.type)) account.balance += line.amount;
                    else account.balance -= line.amount;
                } else {
                    if (['Liability', 'Equity', 'Revenue'].includes(account.type)) account.balance += line.amount;
                    else account.balance -= line.amount;
                }
            }
        });
        
        const newPayrollRun = {
            id: new Date().getTime().toString(),
            date: new Date().toLocaleDateString('pt-AO'),
            grossSalary: breakdown.grossSalary,
            netSalary: breakdown.netSalary,
            totalCompanyCost: breakdown.totalCompanyCost,
            isPaid: false
        };

        onUpdateCompany({
            ...company,
            journalEntries: [newEntry, ...company.journalEntries],
            chartOfAccounts: updatedAccounts,
            payrollHistory: [newPayrollRun, ...company.payrollHistory],
        });

        addNotification("Folha salarial processada e contabilizada com sucesso!", 'success');
        setBreakdown(null);
        setGrossSalary('');
    };


    return (
        <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Processamento de Salários</h3>
            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
                    <div className="flex-grow">
                        <label className="block text-sm font-medium text-gray-600">Total Salários Brutos do Mês</label>
                        <input 
                            type="number" 
                            value={grossSalary}
                            onChange={e => setGrossSalary(e.target.value)}
                            placeholder="Ex: 500000"
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500" 
                        />
                    </div>
                    <button onClick={handleCalculate} className="px-4 py-2 h-10 text-sm font-medium text-white bg-gray-600 rounded-md hover:bg-gray-700 flex-shrink-0">Calcular</button>
                </div>

                {breakdown && (
                    <div className="bg-gray-50 p-4 rounded-lg border space-y-3 animate-fade-in-down">
                        <h4 className="font-semibold text-gray-700">Resumo do Cálculo</h4>
                        <div className="text-sm space-y-1">
                            <div className="flex justify-between"><span>Salário Bruto:</span> <span className="font-mono">{formatCurrency(breakdown.grossSalary)}</span></div>
                            <div className="flex justify-between"><span>Subs. Férias (1/12):</span> <span className="font-mono">{formatCurrency(breakdown.vacationAllowance)}</span></div>
                            <div className="flex justify-between"><span>Subs. Natal (1/12):</span> <span className="font-mono">{formatCurrency(breakdown.christmasAllowance)}</span></div>
                            <div className="flex justify-between font-bold border-t pt-1 mt-1"><span>Total Ilíquido:</span> <span className="font-mono">{formatCurrency(breakdown.totalEarnings)}</span></div>
                        </div>
                         <div className="text-sm space-y-1">
                            <div className="flex justify-between text-red-600"><span>- INSS (3%):</span> <span className="font-mono">{formatCurrency(breakdown.inssEmployee)}</span></div>
                            <div className="flex justify-between text-red-600"><span>- IRT (calculado):</span> <span className="font-mono">{formatCurrency(breakdown.irt)}</span></div>
                            <div className="flex justify-between font-bold border-t pt-1 mt-1"><span>Total Descontos:</span> <span className="font-mono text-red-600">{formatCurrency(breakdown.totalDeductions)}</span></div>
                        </div>
                        <div className="flex justify-between font-bold text-lg border-t-2 pt-2 mt-2"><span>Salário Líquido a Pagar:</span> <span className="font-mono text-green-700">{formatCurrency(breakdown.netSalary)}</span></div>
                        <div className="text-xs text-gray-500 pt-2 border-t mt-2">Custo para a Empresa: <span className="font-mono">{formatCurrency(breakdown.totalCompanyCost)}</span> (Total Ilíquido + INSS 8%)</div>

                        <button onClick={handleProcessPayroll} className="w-full mt-4 bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700">Processar e Contabilizar Folha</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Payroll;