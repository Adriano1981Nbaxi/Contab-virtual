import React, { useState } from 'react';
// FIX: Corrected import path for types
import type { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
  addNotification: (message: string, type: 'error' | 'success' | 'info') => void;
  guestEmail: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, addNotification, guestEmail }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      addNotification('Por favor, preencha o email e a password.', 'error');
      return;
    }

    const storedUsers: (User & {password: string})[] = JSON.parse(localStorage.getItem('users') || '[]');

    if (isRegistering) {
        // Handle Registration
        if (storedUsers.some(u => u.email === email)) {
            addNotification('Este email já está registado. Por favor, faça login.', 'error');
            return;
        }
        const newUser: User = { email, subscription: 'free' };
        const newUserWithPass = { ...newUser, password }; // Don't store password in main user object
        localStorage.setItem('users', JSON.stringify([...storedUsers, newUserWithPass]));
        onLogin(newUser);
    } else {
        // Handle Login
        const foundUser = storedUsers.find(u => u.email === email && u.password === password);
        if (foundUser) {
            const userForSession: User = { email: foundUser.email, subscription: foundUser.subscription };
            onLogin(userForSession);
        } else {
            addNotification('Email ou password inválidos.', 'error');
        }
    }
  };

  const handleGuestAccess = () => {
    const guestUser: User = {
        email: guestEmail,
        subscription: 'free'
    };
    onLogin(guestUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
        <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Contab Virtual Lab</h1>
            </div>
             <p className="text-gray-500 mt-2">A sua plataforma completa de aprendizagem e gestão contabilística.</p>
        </div>

        <button
            onClick={handleGuestAccess}
            type="button"
            className="w-full flex justify-center items-center bg-green-500 text-white py-3 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-200 font-bold text-lg"
        >
            Aceder sem Conta (Modo Convidado)
        </button>
        
        <div className="my-6 flex items-center">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-400 text-sm">OU</span>
            <div className="flex-grow border-t border-gray-300"></div>
        </div>
        
         <p className="text-center text-sm text-gray-600 mb-4">
            {isRegistering ? 'Crie uma conta para salvar o seu progresso na nuvem.' : 'Aceda à sua conta existente.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Email"
                />
            </div>
            <div>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Password"
                />
            </div>
            <button
                type="submit"
                className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition duration-200"
            >
                {isRegistering ? 'Registar' : 'Entrar com Email'}
            </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
            {isRegistering ? 'Já tem uma conta?' : 'Ainda não tem uma conta?'}
            <button onClick={() => setIsRegistering(!isRegistering)} className="font-medium text-primary-600 hover:text-primary-500 ml-1">
                {isRegistering ? 'Faça login' : 'Registe-se'}
            </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;