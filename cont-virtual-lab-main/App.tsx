import React, { useState, useEffect, useCallback } from 'react';
import type { User, NotificationMessage, Company, Theme, FeasibilityStudy } from './types';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import AccountingLab from './components/AccountingLab';
import Notification from './components/Notification';
import { INITIAL_CHART_OF_ACCOUNTS, SCENARIOS } from './constants';
import UserProfile from './components/UserProfile';

type View = 'login' | 'dashboard' | 'lab' | 'profile';

const GUEST_EMAIL = 'guest@contablab.com';

const App: React.FC = () => {
    const [view, setView] = useState<View>('login');
    const [user, setUser] = useState<User | null>(null);
    const [notifications, setNotifications] = useState<NotificationMessage[]>([]);
    const [activeCompanyId, setActiveCompanyId] = useState<string | null>(null);
    const [companies, setCompanies] = useState<Company[]>([]);
    const [theme, setTheme] = useState<Theme>('blue');
    const [feasibilityStudies, setFeasibilityStudies] = useState<FeasibilityStudy[]>([]);


    // Load state from localStorage on initial render
    useEffect(() => {
        try {
            const savedUser = localStorage.getItem('user');
            if (savedUser) {
                const parsedUser = JSON.parse(savedUser);
                setUser(parsedUser);

                const savedCompanies = localStorage.getItem(`${parsedUser.email}_companies`);
                if (savedCompanies) setCompanies(JSON.parse(savedCompanies));
                
                const savedCompanyId = localStorage.getItem(`${parsedUser.email}_activeCompanyId`);
                if(savedCompanyId) {
                    setActiveCompanyId(savedCompanyId);
                    setView('lab');
                } else {
                     // Bypass login screen for returning guests
                    if (parsedUser.email === GUEST_EMAIL) {
                        setView('dashboard');
                    } else {
                        setView('dashboard');
                    }
                }
                
                const savedStudies = localStorage.getItem(`${parsedUser.email}_feasibilityStudies`);
                if(savedStudies) setFeasibilityStudies(JSON.parse(savedStudies));

            } else {
                setView('login');
            }

            const savedTheme = localStorage.getItem('theme');
            if (savedTheme) setTheme(savedTheme as Theme);
            else document.documentElement.setAttribute('data-theme', 'blue');

        } catch (error) {
            console.error("Failed to load from localStorage", error);
        }
    }, []);
    
    // Persist theme to localStorage
    useEffect(() => {
        localStorage.setItem('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);
    
    const persistData = (key: 'companies' | 'activeCompanyId' | 'feasibilityStudies', data: any) => {
        if(user) {
            localStorage.setItem(`${user.email}_${key}`, JSON.stringify(data));
        }
    };

    const addNotification = useCallback((message: string, type: 'success' | 'error' | 'info') => {
        const id = new Date().getTime();
        setNotifications(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setNotifications(current => current.filter(n => n.id !== id));
        }, 5000);
    }, []);

    const handleLogin = (loggedInUser: User) => {
        setUser(loggedInUser);
        localStorage.setItem('user', JSON.stringify(loggedInUser));
        
        if (loggedInUser.email !== GUEST_EMAIL) {
            addNotification(`Bem-vindo, ${loggedInUser.email}!`, 'success');
        } else {
            addNotification(`Bem-vindo! O seu progresso será guardado neste navegador.`, 'info');
        }


        const savedCompanies = JSON.parse(localStorage.getItem(`${loggedInUser.email}_companies`) || '[]');
        if (savedCompanies.length === 0) {
            const firstScenarioId = SCENARIOS.find(s => s.activities === 'all' || s.activities.includes('Comércio'))?.id || 1;
            const defaultCompany: Company = {
                id: 'default-practice-company',
                name: 'Minha Primeira Empresa (Prática)',
                activity: 'Comércio',
                mode: 'practice',
                chartOfAccounts: JSON.parse(JSON.stringify(INITIAL_CHART_OF_ACCOUNTS)),
                journalEntries: [],
                currentScenarioId: firstScenarioId,
                invoices: [],
                invoiceCounter: 0,
                payrollHistory: [],
                employees: [],
            };
            setCompanies([defaultCompany]);
            persistData('companies', [defaultCompany]);
        } else {
            setCompanies(savedCompanies);
        }
        
        const savedStudies = JSON.parse(localStorage.getItem(`${loggedInUser.email}_feasibilityStudies`) || '[]');
        setFeasibilityStudies(savedStudies);
        
        setView('dashboard');
    };
    
    const handleLogout = () => {
        setUser(null);
        setActiveCompanyId(null);
        setView('login');
        if(user) {
            localStorage.removeItem(`${user.email}_activeCompanyId`);
        }
        localStorage.removeItem('user');
        addNotification('Sessão terminada com sucesso.', 'info');
    };

    const handleUpgrade = () => {
        if (!user) return;
        const upgradedUser = { ...user, subscription: 'premium' as const };
        setUser(upgradedUser);
        localStorage.setItem('user', JSON.stringify(upgradedUser));
        addNotification('Parabéns! O seu plano foi atualizado para Premium.', 'success');
    };
    
    const handleUpdateCompany = (updatedCompany: Company) => {
        const newCompanies = companies.map(c => c.id === updatedCompany.id ? updatedCompany : c);
        setCompanies(newCompanies);
        persistData('companies', newCompanies);
    };

    const handleGoToDashboard = () => {
        setActiveCompanyId(null);
        if(user){
            localStorage.removeItem(`${user.email}_activeCompanyId`);
        }
        setView('dashboard');
    };
    
    const handleSelectCompany = (companyId: string) => {
        setActiveCompanyId(companyId);
        persistData('activeCompanyId', companyId);
        setView('lab');
    }
    
    const handleCreateCompany = (name: string, activity: Company['activity'], mode: Company['mode']) => {
        if (!user) return;

        const firstScenarioId = SCENARIOS.find(s => s.activities === 'all' || s.activities.includes(activity))?.id || 1;
        
        const newCompany: Company = {
            id: new Date().getTime().toString(),
            name,
            activity,
            mode,
            chartOfAccounts: JSON.parse(JSON.stringify(INITIAL_CHART_OF_ACCOUNTS)),
            journalEntries: [],
            currentScenarioId: mode === 'practice' ? firstScenarioId : 0,
            invoices: [],
            invoiceCounter: 0,
            payrollHistory: [],
            employees: [],
        };
        const updatedCompanies = [...companies, newCompany];
        setCompanies(updatedCompanies);
        persistData('companies', updatedCompanies);
        addNotification(`Empresa "${name}" criada com sucesso!`, 'success');
    };

    const handleSaveStudy = (study: FeasibilityStudy) => {
        const existingIndex = feasibilityStudies.findIndex(s => s.id === study.id);
        let newStudies;
        if (existingIndex > -1) {
            newStudies = feasibilityStudies.map(s => s.id === study.id ? study : s);
        } else {
            newStudies = [study, ...feasibilityStudies];
        }
        setFeasibilityStudies(newStudies);
        persistData('feasibilityStudies', newStudies);
    };

    const handleDeleteStudy = (studyId: string) => {
        const newStudies = feasibilityStudies.filter(s => s.id !== studyId);
        setFeasibilityStudies(newStudies);
        persistData('feasibilityStudies', newStudies);
        addNotification('Estudo de viabilidade apagado.', 'info');
    };

    const handleChangePassword = (currentPassword: string, newPassword: string): boolean => {
        if (!user) return false;

        const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = storedUsers.findIndex((u: any) => u.email === user.email && u.password === currentPassword);
        
        if (userIndex === -1) {
            addNotification("A password atual está incorreta.", "error");
            return false;
        }

        storedUsers[userIndex].password = newPassword;
        localStorage.setItem('users', JSON.stringify(storedUsers));
        addNotification("Password alterada com sucesso!", "success");
        return true;
    };
    
    const handleDeleteAccount = () => {
        if (!user) return;

        const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = storedUsers.filter((u: any) => u.email !== user.email);
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        
        // Also remove user-specific data
        localStorage.removeItem(`${user.email}_companies`);
        localStorage.removeItem(`${user.email}_activeCompanyId`);
        localStorage.removeItem(`${user.email}_feasibilityStudies`);

        addNotification("Conta apagada com sucesso. Sentiremos a sua falta!", "info");
        handleLogout();
    };
    
    const activeCompany = companies.find(c => c.id === activeCompanyId);
    
    const renderView = () => {
        if (!user || view === 'login') {
            return <LoginPage onLogin={handleLogin} addNotification={addNotification} guestEmail={GUEST_EMAIL} />;
        }
        
        switch (view) {
            case 'lab':
                return activeCompany ? (
                    <AccountingLab 
                        user={user} 
                        company={activeCompany}
                        onUpdateCompany={handleUpdateCompany}
                        onGoToDashboard={handleGoToDashboard}
                        onLogout={handleLogout} 
                        onUpgrade={handleUpgrade}
                        addNotification={addNotification}
                        theme={theme}
                        onThemeChange={setTheme}
                        onNavigateToProfile={() => setView('profile')}
                        guestEmail={GUEST_EMAIL}
                    />
                ) : (handleGoToDashboard(), null); // Fallback to dashboard if no active company
            
            case 'profile':
                return (
                    <UserProfile
                        user={user}
                        onGoToDashboard={handleGoToDashboard}
                        onLogout={handleLogout}
                        onUpgrade={handleUpgrade}
                        addNotification={addNotification}
                        theme={theme}
                        onThemeChange={setTheme}
                        onChangePassword={handleChangePassword}
                        onDeleteAccount={handleDeleteAccount}
                    />
                );
                
            case 'dashboard':
            default:
                return (
                    <Dashboard 
                        user={user}
                        companies={companies}
                        onCreateCompany={handleCreateCompany}
                        onSelectCompany={handleSelectCompany}
                        onLogout={handleLogout}
                        onUpgrade={handleUpgrade}
                        addNotification={addNotification}
                        theme={theme}
                        onThemeChange={setTheme}
                        onNavigateToProfile={() => setView('profile')}
                        feasibilityStudies={feasibilityStudies}
                        onSaveStudy={handleSaveStudy}
                        onDeleteStudy={handleDeleteStudy}
                        guestEmail={GUEST_EMAIL}
                    />
                );
        }
    };

    return (
        <>
            <Notification notifications={notifications} />
            {renderView()}
        </>
    );
};

export default App;
