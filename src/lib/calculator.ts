import type { UserInputs, SimulationYear, CalculationResult } from '@/types';

function simulateRun(yearsToWork: number, inputs: UserInputs): SimulationYear[] {
  const yearlyData: SimulationYear[] = [];
  let corpus = inputs.currentCorpus;
  let income = inputs.annualIncome;
  let expense = inputs.monthlyExpense * 12;

  const retirementAge = inputs.currentAge + yearsToWork;
  const incomeGrowthRate = inputs.generalInflation;

  for (let age = inputs.currentAge; age <= inputs.lifeExpectancy; age++) {
    const isWorking = age < retirementAge;
    const status: 'Working' | 'Retired' = isWorking ? 'Working' : 'Retired';

    // Standard expense logic (no multipliers)
    const currentExpense = expense;

    if (isWorking) {
      corpus = corpus * (1 + inputs.roi / 100);
      const savings = income - currentExpense;
      corpus = corpus + savings;
      income = income * (1 + incomeGrowthRate / 100);
    } else {
      corpus = corpus * (1 + inputs.roi / 100);
      corpus = corpus - currentExpense;
    }

    yearlyData.push({
      age,
      status,
      income: isWorking ? income : 0,
      expense: currentExpense,
      corpus,
    });

    // Inflate expense for next year
    expense = expense * (1 + inputs.generalInflation / 100);
  }

  return yearlyData;
}

export function calculateMinimumYears(inputs: UserInputs): CalculationResult {
  // Check 0 years first
  let testZero = simulateRun(0, inputs);
  if (testZero[testZero.length - 1].corpus > 0) {
    return {
      yearsNeeded: 0,
      retirementAge: inputs.currentAge,
      monthlyExpense: inputs.monthlyExpense,
      finalCorpus: testZero[testZero.length - 1].corpus,
      yearlyData: testZero,
    };
  }

  // Loop 1 to 50
  for (let n = 1; n <= 50; n++) {
    const data = simulateRun(n, inputs);
    if (data[data.length - 1].corpus > 0) {
      return {
        yearsNeeded: n,
        retirementAge: inputs.currentAge + n,
        monthlyExpense: inputs.monthlyExpense,
        finalCorpus: data[data.length - 1].corpus,
        yearlyData: data,
      };
    }
  }

  // Fail case (>50 years)
  const failData = simulateRun(50, inputs);
  return {
    yearsNeeded: 51,
    retirementAge: inputs.currentAge + 50,
    monthlyExpense: inputs.monthlyExpense,
    finalCorpus: failData[failData.length - 1].corpus,
    yearlyData: failData,
  };
}
