import { useState, useEffect } from 'react';
import type { UserInputs, CalculationResult } from './types';
import { calculateMinimumYears } from './lib/calculator';
import { InputPanel } from './components/InputPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { TooltipProvider } from './components/ui/tooltip';

const defaultInputs: UserInputs = {
  currentAge: 28,
  lifeExpectancy: 85,
  currentCorpus: 1000000, // ₹10 L
  annualIncome: 1500000, // ₹15 L
  monthlyExpense: 50000, // ₹50 K
  roi: 12,
  generalInflation: 6,
};

function App() {
  const [inputs, setInputs] = useState<UserInputs>(defaultInputs);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    // Debounce calculation
    setIsCalculating(true);
    const timer = setTimeout(() => {
      try {
        const calculatedResult = calculateMinimumYears(inputs);
        setResult(calculatedResult);
      } catch (error) {
        console.error('Calculation error:', error);
      } finally {
        setIsCalculating(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [inputs]);

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-2">FIRE Timeline Calculator</h1>
            <p className="text-muted-foreground">
              Calculate the minimum years you need to work before achieving Financial Independence, Retire Early
            </p>
          </header>

          <div className="flex flex-col lg:flex-row gap-6">
            <InputPanel inputs={inputs} onInputsChange={setInputs} />
            <ResultsPanel result={isCalculating ? null : result} />
          </div>

          <footer className="mt-12 text-center text-sm text-muted-foreground">
            <p>
              This calculator uses a year-by-year simulation to find the optimal retirement timeline.
              All calculations are done locally in your browser.
            </p>
          </footer>
        </div>
      </div>
    </TooltipProvider>
  );
}

export default App;
