import React, { useState } from 'react';
// FIX: Corrected import path for types
import type { Company, Invoice, InvoiceItem, JournalEntryLine } from '../types';

interface InvoicingProps {
    company: Company;
    onUpdateCompany: (company: Company) => void;
    addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

const formatCurrency = (value: number) => new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);

const Invoicing: React.FC<InvoicingProps> = ({ company, onUpdateCompany, addNotification }) => {
    const [view, setView] = useState<'list' | 'new'>('list');
    const [customer, setCustomer] = useState('');
    const [items, setItems] = useState<InvoiceItem[]>([{ description: '', quantity: 1, price: 0 }]);

    const handleAddItem = () => setItems([...items, { description: '', quantity: 1, price: 0 }]);
    const handleRemoveItem = (index: number) => {
        if (items.length > 1) {
            setItems(items.filter((_, i) => i !== index));
        }
    };
    const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
        const newItems = [...items];
        (newItems[index] as any)[field] = value;
        setItems(newItems);
    };

    const calculateTotals = () => {
        const subtotal = items.reduce((acc, item) => acc + (Number(item.quantity) || 0) * (Number(item.price) || 0), 0);
        const vat = subtotal * 0.14; // Angola VAT rate
        const total = subtotal + vat;
        return { subtotal, vat, total };
    };
    
    const { subtotal, vat, total } = calculateTotals();

    const resetForm = () => {
        setCustomer('');
        setItems([{ description: '', quantity: 1, price: 0 }]);
        setView('list');
    };

    const handleCreateInvoice = () => {
        if (!customer.trim() || items.some(i => !i.description.trim() || i.price <= 0)) {
            addNotification('Preencha o cliente e todos os itens da fatura com preço válido.', 'error');
            return;
        }

        const newInvoiceCounter = company.invoiceCounter + 1;
        const newInvoice: Invoice = {
            id: newInvoiceCounter,
            date: new Date().toLocaleDateString('pt-AO'),
            customer,
            items,
            subtotal,
            vat,
            total,
            status: 'Pendente',
        };

        const revenueAccountId = company.activity === 'Comércio' ? '411' : '421';
        const journalLines: JournalEntryLine[] = [
            { accountId: '121', type: 'debit', amount: total }, // Clientes
            { accountId: revenueAccountId, type: 'credit', amount: subtotal }, // Vendas ou Serviços
            { accountId: '241', type: 'credit', amount: vat }, // Estado - IVA Liquidado
        ];
        
        // Create new journal entry
        const newEntry = {
            id: company.journalEntries.length + 1,
            date: new Date().toLocaleDateString('pt-AO'),
            description: `Fatura #${newInvoiceCounter} para ${customer}`,
            lines: journalLines,
        };

        // Apply changes to accounts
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

        onUpdateCompany({
            ...company,
            invoices: [newInvoice, ...company.invoices],
            invoiceCounter: newInvoiceCounter,
            journalEntries: [newEntry, ...company.journalEntries],
            chartOfAccounts: updatedAccounts,
        });

        addNotification(`Fatura #${newInvoiceCounter} criada com sucesso!`, 'success');
        resetForm();
    };

    const handleMarkAsPaid = (invoiceId: number) => {
        const invoice = company.invoices.find(inv => inv.id === invoiceId);
        if (!invoice || invoice.status === 'Paga') return;

        const journalLines: JournalEntryLine[] = [
            { accountId: '112', type: 'debit', amount: invoice.total }, // Depósitos à Ordem
            { accountId: '121', type: 'credit', amount: invoice.total }, // Clientes
        ];

        const newEntry = {
            id: company.journalEntries.length + 1,
            date: new Date().toLocaleDateString('pt-AO'),
            description: `Recebimento da Fatura #${invoiceId}`,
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

        const updatedInvoices = company.invoices.map(inv => inv.id === invoiceId ? { ...inv, status: 'Paga' } : inv);

        onUpdateCompany({
            ...company,
            invoices: updatedInvoices,
            journalEntries: [newEntry, ...company.journalEntries],
            chartOfAccounts: updatedAccounts,
        });
        
        addNotification(`Fatura #${invoiceId} marcada como paga.`, 'success');
    };

    if (view === 'new') {
        return (
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-800">Nova Fatura</h3>
                    <button onClick={() => setView('list')} className="text-sm text-primary-600 hover:underline">Voltar à Lista</button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Cliente</label>
                        <input type="text" value={customer} onChange={e => setCustomer(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500" />
                    </div>
                    {items.map((item, index) => (
                        <div key={index} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                            <input type="text" placeholder="Descrição" value={item.description} onChange={e => handleItemChange(index, 'description', e.target.value)} className="sm:col-span-6 mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                            <input type="number" placeholder="Qtd" value={item.quantity} onChange={e => handleItemChange(index, 'quantity', Number(e.target.value))} className="sm:col-span-2 mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                            <input type="number" placeholder="Preço" value={item.price} onChange={e => handleItemChange(index, 'price', Number(e.target.value))} className="sm:col-span-3 mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                            <div className="sm:col-span-1 text-right">
                                {items.length > 1 && (
                                    <button onClick={() => handleRemoveItem(index)} className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-100">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                    <button onClick={handleAddItem} className="text-sm text-primary-600 hover:text-primary-800 font-medium">+ Adicionar Item</button>
                    <div className="border-t pt-4 mt-4 space-y-2 text-sm text-right">
                        <div>Subtotal: <span className="font-mono">{formatCurrency(subtotal)}</span></div>
                        <div>IVA (14%): <span className="font-mono">{formatCurrency(vat)}</span></div>
                        <div className="font-bold text-base">Total: <span className="font-mono">{formatCurrency(total)}</span></div>
                    </div>
                    <button onClick={handleCreateInvoice} className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700">Emitir Fatura</button>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-800">Faturas Emitidas</h3>
                <button onClick={() => setView('new')} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700">+ Nova Fatura</button>
            </div>
            <div className="space-y-3">
                {company.invoices.length > 0 ? company.invoices.map(inv => (
                    <div key={inv.id} className="bg-gray-50 p-4 rounded-md border">
                        <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                            <div>
                                <p className="font-semibold text-gray-800">Fatura #{inv.id} - {inv.customer}</p>
                                <p className="text-sm text-gray-500">Data: {inv.date} | Total: {formatCurrency(inv.total)}</p>
                            </div>
                            <div className="text-left sm:text-right w-full sm:w-auto">
                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${inv.status === 'Paga' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{inv.status}</span>
                                {inv.status === 'Pendente' && (
                                    <button onClick={() => handleMarkAsPaid(inv.id)} className="text-xs text-primary-600 hover:underline ml-0 sm:ml-2 mt-1 sm:mt-0 block sm:inline-block">Marcar como Paga</button>
                                )}
                            </div>
                        </div>
                    </div>
                )) : <p className="text-center text-gray-500 py-4">Nenhuma fatura emitida.</p>}
            </div>
        </div>
    );
};

export default Invoicing;