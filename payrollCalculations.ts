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

const calculateIRT = (taxableBase: number): number => {
    let irt = 0;
    if (taxableBase <= 70000) {
        irt = 0;
    } else if (taxableBase <= 100000) {
        irt = (taxableBase * 0.10) - 7000;
    } else if (taxableBase <= 150000) {
        irt = (taxableBase * 0.13) - 10000;
    } else if (taxableBase <= 200000) {
        irt = (taxableBase * 0.16) - 14500;
    } else if (taxableBase <= 300000) {
        irt = (taxableBase * 0.18) - 18500;
    } else if (taxableBase <= 500000) {
        irt = (taxableBase * 0.19) - 21500;
    } else if (taxableBase <= 1000000) {
        irt = (taxableBase * 0.20) - 26500;
    } else if (taxableBase <= 1500000) {
        irt = (taxableBase * 0.21) - 36500;
    } else if (taxableBase <= 2000000) {
        irt = (taxableBase * 0.22) - 51500;
    } else if (taxableBase <= 2500000) {
        irt = (taxableBase * 0.23) - 71500;
    } else {
        irt = (taxableBase * 0.25) - 121500;
    }
    return Math.max(0, irt); // Ensure IRT is not negative
};

export const calculatePayroll = (grossSalary: number): PayrollBreakdown => {
    const gross = Number(grossSalary) || 0;
    
    // Proportional allowances (duodecimos)
    const christmasAllowance = gross / 12;
    const vacationAllowance = gross / 12;
    
    // Total earnings for the employee this month
    const totalEarnings = gross + christmasAllowance + vacationAllowance;

    // INSS is calculated on the base gross salary
    const inssEmployee = gross * 0.03;
    
    // Taxable base for IRT is gross salary minus employee's INSS contribution
    const taxableBase = gross - inssEmployee;
    const irt = calculateIRT(taxableBase);
    
    const totalDeductions = inssEmployee + irt;
    const netSalary = totalEarnings - totalDeductions;

    // Employer's contribution
    const inssEmployer = gross * 0.08;
    
    // Total cost for the company
    const totalCompanyCost = totalEarnings + inssEmployer;

    return {
        grossSalary: gross,
        christmasAllowance,
        vacationAllowance,
        totalEarnings,
        inssEmployee,
        taxableBase,
        irt,
        totalDeductions,
        netSalary,
        inssEmployer,
        totalCompanyCost
    };
};
