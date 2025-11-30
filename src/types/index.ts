export interface UserInputs {
  currentAge: number;
  lifeExpectancy: number;
  currentCorpus: number;
  annualIncome: number;
  monthlyExpense: number;
  roi: number; // Return on investment (percentage)
  generalInflation: number; // General inflation rate (percentage)
}

export interface SimulationYear {
  age: number;
  status: 'Working' | 'Retired';
  income: number;
  expense: number;
  corpus: number;
}

export interface CalculationResult {
  yearsNeeded: number;
  retirementAge: number;
  finalCorpus: number;
  monthlyExpense: number;
  yearlyData: SimulationYear[];
}
