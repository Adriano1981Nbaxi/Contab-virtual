import React, { useState } from 'react';
// FIX: Corrected import path for types
import type { Company, Employee } from '../types';

interface EmployeesProps {
    company: Company;
    onUpdateCompany: (company: Company) => void;
    addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
}

const EXPIRATION_ALERT_DAYS = 30;

const Employees: React.FC<EmployeesProps> = ({ company, onUpdateCompany, addNotification }) => {
    const [view, setView] = useState<'list' | 'new'>('list');
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [biNumber, setBiNumber] = useState('');
    const [biExpirationDate, setBiExpirationDate] = useState('');

    const resetForm = () => {
        setName('');
        setRole('');
        setBiNumber('');
        setBiExpirationDate('');
        setView('list');
    };

    const handleAddEmployee = () => {
        if (!name.trim() || !role.trim() || !biNumber.trim() || !biExpirationDate) {
            addNotification('Por favor, preencha todos os campos do funcionário.', 'error');
            return;
        }

        const newEmployee: Employee = {
            id: new Date().getTime().toString(),
            name,
            role,
            biNumber,
            biExpirationDate,
        };

        onUpdateCompany({
            ...company,
            employees: [...company.employees, newEmployee],
        });

        addNotification(`Funcionário "${name}" adicionado com sucesso.`, 'success');
        resetForm();
    };

    const getExpirationStatus = (dateString: string) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Normalize to start of day
        const expirationDate = new Date(dateString);
        if (isNaN(expirationDate.getTime())) {
            return null; // Invalid date
        }

        const diffTime = expirationDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) {
            return <span className="text-xs font-bold text-red-600">EXPIRADO</span>;
        }
        if (diffDays <= EXPIRATION_ALERT_DAYS) {
            return <span className="text-xs font-bold text-yellow-600">A EXPIRAR EM {diffDays} DIAS</span>;
        }
        return null;
    };

    if (view === 'new') {
        return (
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-800">Adicionar Novo Funcionário</h3>
                    <button onClick={() => setView('list')} className="text-sm text-primary-600 hover:underline">Voltar à Lista</button>
                </div>
                <div className="space-y-4 max-w-lg">
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Nome Completo</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-600">Cargo</label>
                        <input type="text" value={role} onChange={e => setRole(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-600">Nº do Bilhete de Identidade</label>
                        <input type="text" value={biNumber} onChange={e => setBiNumber(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-600">Data de Validade do BI</label>
                        <input type="date" value={biExpirationDate} onChange={e => setBiExpirationDate(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <button onClick={handleAddEmployee} className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700">Adicionar Funcionário</button>
                </div>
            </div>
        );
    }
    
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-800">Lista de Funcionários</h3>
                <button onClick={() => setView('new')} className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700">+ Novo Funcionário</button>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-2 text-left font-medium text-gray-500 uppercase">Nome</th>
                            <th className="px-4 py-2 text-left font-medium text-gray-500 uppercase">Cargo</th>
                            <th className="px-4 py-2 text-left font-medium text-gray-500 uppercase">Validade do BI</th>
                            <th className="px-4 py-2 text-left font-medium text-gray-500 uppercase">Alerta</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {company.employees.length > 0 ? company.employees.map(emp => (
                            <tr key={emp.id}>
                                <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900">{emp.name}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-gray-500">{emp.role}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-gray-500 font-mono">{new Date(emp.biExpirationDate).toLocaleDateString('pt-AO')}</td>
                                <td className="px-4 py-3 whitespace-nowrap">{getExpirationStatus(emp.biExpirationDate)}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={4} className="text-center text-gray-500 py-8">Nenhum funcionário registado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Employees;