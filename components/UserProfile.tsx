import React, { useState } from 'react';
// FIX: Corrected import path for types
import type { User, Theme } from '../types';
import Header from './Header';

interface UserProfileProps {
    user: User;
    onGoToDashboard: () => void;
    onLogout: () => void;
    onUpgrade: () => void;
    addNotification: (message: string, type: 'success' | 'error' | 'info') => void;
    theme: Theme;
    onThemeChange: (theme: Theme) => void;
    onChangePassword: (currentPassword: string, newPassword: string) => boolean;
    onDeleteAccount: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ 
    user, onGoToDashboard, onLogout, onUpgrade, addNotification, 
    theme, onThemeChange, onChangePassword, onDeleteAccount 
}) => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const handleChangePassword = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            addNotification("A nova password e a confirmação não coincidem.", "error");
            return;
        }
        if (newPassword.length < 6) {
            addNotification("A nova password deve ter pelo menos 6 caracteres.", "error");
            return;
        }

        const success = onChangePassword(currentPassword, newPassword);

        if (success) {
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        }
    };
    
    const handleDeleteAccount = () => {
        onDeleteAccount();
        setShowDeleteConfirm(false);
    };


    return (
        <div className="min-h-screen bg-slate-100">
             <Header 
                user={user} 
                onLogout={onLogout} 
                onUpgrade={onUpgrade} 
                onGoToDashboard={onGoToDashboard}
                theme={theme}
                onThemeChange={onThemeChange}
            />
            <main className="container mx-auto p-4 md:p-8 max-w-4xl">
                 <h1 className="text-3xl font-bold text-gray-800 mb-8">Meu Perfil e Configurações</h1>

                 <div className="space-y-8">
                    {/* Account Info Card */}
                    <div className="bg-white p-6 rounded-lg shadow-md border">
                        <h2 className="text-xl font-semibold mb-4">Informações da Conta</h2>
                        <div className="space-y-2 text-sm">
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>Plano de Subscrição:</strong> <span className={`font-bold ${user.subscription === 'premium' ? 'text-green-600' : 'text-gray-600'}`}>{user.subscription === 'premium' ? 'Premium' : 'Grátis'}</span></p>
                        </div>
                    </div>

                    {/* Subscription Management */}
                    {user.subscription === 'free' && (
                        <button onClick={onUpgrade} className="w-full text-left bg-white p-6 rounded-lg shadow-md border border-primary-500 hover:shadow-lg transition-shadow">
                             <h2 className="text-xl font-semibold mb-4">Gerir Subscrição</h2>
                             <p className="text-sm text-gray-600 mb-4">O seu plano atual é Grátis. Faça upgrade para desbloquear todas as funcionalidades, incluindo o Modo de Trabalho Real, dicas de IA e uma experiência sem anúncios.</p>
                             <div className="inline-block px-6 py-2 bg-primary-600 text-white font-bold rounded-md">Fazer Upgrade para Premium</div>
                        </button>
                    )}

                     {/* Security Card */}
                    <div className="bg-white p-6 rounded-lg shadow-md border">
                        <h2 className="text-xl font-semibold mb-4">Segurança</h2>
                        <form onSubmit={handleChangePassword} className="space-y-4 max-w-sm">
                             <h3 className="font-medium">Alterar Password</h3>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Password Atual</label>
                                <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} required className="mt-1 w-full p-2 border rounded-md"/>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700">Nova Password</label>
                                <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required className="mt-1 w-full p-2 border rounded-md"/>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700">Confirmar Nova Password</label>
                                <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required className="mt-1 w-full p-2 border rounded-md"/>
                            </div>
                            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700">Alterar Password</button>
                        </form>
                    </div>

                     {/* Danger Zone */}
                    <div className="bg-white p-6 rounded-lg shadow-md border border-red-300">
                         <h2 className="text-xl font-semibold mb-2 text-red-700">Zona de Perigo</h2>
                         <p className="text-sm text-gray-600 mb-4">Esta ação não pode ser desfeita. Isto irá apagar permanentemente a sua conta e todos os dados associados.</p>
                         <button onClick={() => setShowDeleteConfirm(true)} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700">Apagar Conta</button>
                    </div>
                 </div>
            </main>

            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
                    <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md text-center">
                        <h2 className="text-2xl font-bold mb-4 text-red-700">Tem a certeza?</h2>
                        <p className="text-gray-600 mb-6">Está prestes a apagar permanentemente a sua conta. Todos os seus dados, incluindo empresas e estudos de viabilidade, serão perdidos. Esta ação não pode ser desfeita.</p>
                        <div className="flex justify-center space-x-4">
                            <button onClick={() => setShowDeleteConfirm(false)} className="px-6 py-2 font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Cancelar</button>
                            <button onClick={handleDeleteAccount} className="px-6 py-2 font-medium text-white bg-red-600 rounded-md hover:bg-red-700">Sim, Apagar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserProfile;