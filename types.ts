
export type Theme = 'blue' | 'green' | 'purple';

export interface User {
  email: string;
  subscription: 'free' | 'premium';
}

export interface NotificationMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type AccountType = 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
}

export interface JournalEntryLine {
  accountId: string;
  type: 'debit' | 'credit';
  amount: number;
}

export interface JournalEntry {
  id: number | string;
  date: string;
  description: string;
  lines: JournalEntryLine[];
}

export interface InvoiceItem {
    description: string;
    quantity: number;
    price: number;
}

export interface Invoice {
    id: number;
    date: string;
    customer: string;
    items: InvoiceItem[];
    subtotal: number;
    vat: number;
    total: number;
    status: 'Pendente' | 'Paga';
}

export interface PayrollRun {
    id: string;
    date: string;
    grossSalary: number;
    netSalary: number;
    totalCompanyCost: number;
    isPaid: boolean;
}

export interface Employee {
    id: string;
    name: string;
    role: string;
    biNumber: string;
    biExpirationDate: string;
}

export interface Company {
  id: string;
  name: string;
  activity: 'Comércio' | 'Serviços' | 'Indústria';
  mode: 'practice' | 'work';
  chartOfAccounts: Account[];
  journalEntries: JournalEntry[];
  currentScenarioId: number;
  invoices: Invoice[];
  invoiceCounter: number;
  payrollHistory: PayrollRun[];
  employees: Employee[];
}

export interface Scenario {
  id: number;
  title: string;
  description: {
    technical: string;
    simple: string;
  };
  hint?: string | null;
  activities: 'all' | ('Comércio' | 'Serviços' | 'Indústria')[];
}

export interface Document {
  id: string;
  title: string;
  type: string;
  date: string;
  content: string;
}

export interface QuizQuestion {
  id: number;
  question: {
    technical: string;
    simple: string;
  };
  answer: boolean;
  explanation: string;
}

export interface AccountDefinition {
  id: string;
  name: string;
  technical: string;
  simple: string;
}

export interface Advertisement {
  id: string;
  title: string;
  content: string;
  cta: string;
  icon: 'star' | 'rocket';
}

export interface FeasibilityData {
    projectDescription?: string;
    projectLocation?: string;
    financialProjections?: {
        initialInvestment: number;
        monthlyRevenue: number;
        monthlyExpenses: number;
    };
    analysis?: string;
    recommendation?: 'Recomendado' | 'Recomendado com Cautela' | 'Não Recomendado';
    confidenceScore?: number;
}

export interface FeasibilityStudy {
  id: string;
  createdAt: string;
  status: 'Em Progresso' | 'Concluído';
  projectName: string;
  data: FeasibilityData;
}


export interface PayrollBreakdown {
    grossSalary: number;
    christmasAllowance: number;
    vacationAllowance: number;
    totalEarnings: number;
    inssEmployee: number;
    taxableBase: number;
    irt: number;
    totalDeductions: number;
    netSalary: number;
    inssEmployer: number;
    totalCompanyCost: number;
}
