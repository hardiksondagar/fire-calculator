import type { CalculationResult } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CorpusChart } from './CorpusChart';
import { BreakdownTable } from './BreakdownTable';
import { formatIndianCurrency } from '@/lib/utils';

interface ResultsPanelProps {
  result: CalculationResult | null;
}

export function ResultsPanel({ result }: ResultsPanelProps) {
  if (!result) {
    return (
      <Card className="flex-1 border-0 bg-[#121212] shadow-2xl">
        <CardHeader>
          <CardTitle className="text-white/90">Results</CardTitle>
          <CardDescription>
            Enter your details to calculate your FIRE timeline
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-[400px]">
          <p className="text-muted-foreground">Waiting for inputs...</p>
        </CardContent>
      </Card>
    );
  }

  const isImpossible = result.yearsNeeded > 50;

  return (
    <Card className="flex-1 border-0 bg-[#121212] shadow-2xl overflow-hidden">
      <CardHeader className="pb-4 pt-6">
        <CardTitle className="text-xl font-bold tracking-wide text-white/90">
          Your FIRE Timeline
        </CardTitle>
        <CardDescription>
          Based on your inputs, here's when you can retire
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-8">
        <div className="text-center py-6 border-b border-white/5">
          {isImpossible ? (
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-red-500">Not Feasible</h2>
              <p className="text-lg text-muted-foreground">
                With current inputs, retirement is not achievable within 50 years
              </p>
              <p className="text-sm text-muted-foreground">
                Final corpus after 50 years: {formatIndianCurrency(result.finalCorpus)}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="text-7xl font-bold text-white tracking-tighter">
                  {result.yearsNeeded} <span className="text-4xl text-muted-foreground font-normal">Years</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  to reach Financial Independence
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8 max-w-md mx-auto">
                <div className="p-4 rounded-xl bg-[#1a1a1a] border border-white/5">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Retirement Age</p>
                  <p className="text-2xl font-mono font-bold text-white">{result.retirementAge}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#1a1a1a] border border-white/5">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Final Corpus</p>
                  <p className="text-2xl font-mono font-bold text-emerald-400">
                    {formatIndianCurrency(result.finalCorpus)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-white/90">Corpus Trajectory</h3>
          <CorpusChart data={result.yearlyData} />
        </div>

        <BreakdownTable data={result.yearlyData} />
      </CardContent>
    </Card>
  );
}
