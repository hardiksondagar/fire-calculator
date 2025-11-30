import type { UserInputs } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { HelpCircle, TrendingUp, IndianRupee, Calendar, Activity } from 'lucide-react';
import { SmartMoneyInput } from '@/components/ui/smart-money-input';

interface InputPanelProps {
  inputs: UserInputs;
  onInputsChange: (inputs: UserInputs) => void;
}

export function InputPanel({ inputs, onInputsChange }: InputPanelProps) {
  const handleChange = (field: keyof UserInputs, value: number | string) => {
    onInputsChange({ ...inputs, [field]: value });
  };

  return (
    <div className="w-full lg:w-[400px] space-y-6">
      <Card className="border-0 bg-[#121212] shadow-2xl overflow-hidden">
        <CardHeader className="pb-4 pt-6">
          <CardTitle className="text-xl font-bold tracking-wide text-white/90">
            Financial Profile
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-7">
          {/* Age Section */}
          <div className="grid grid-cols-2 gap-5">
            <div className="group">
              <div className="mb-3">
                <Label htmlFor="currentAge" className="text-xs text-muted-foreground uppercase tracking-wider font-semibold group-hover:text-white/80 transition-colors">
                  Current Age
                </Label>
              </div>
              <div className="relative">
                <Input
                  id="currentAge"
                  type="number"
                  className="cred-input h-12 text-lg font-mono pl-9"
                  value={inputs.currentAge}
                  onChange={(e) => handleChange('currentAge', parseInt(e.target.value))}
                />
                <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground/50" />
              </div>
            </div>
            <div className="group">
              <div className="mb-3">
                <Label htmlFor="lifeExpectancy" className="text-xs text-muted-foreground uppercase tracking-wider font-semibold group-hover:text-white/80 transition-colors">
                  Life Exp.
                </Label>
              </div>
              <div className="relative">
                <Input
                  id="lifeExpectancy"
                  type="number"
                  className="cred-input h-12 text-lg font-mono pl-9"
                  value={inputs.lifeExpectancy}
                  onChange={(e) => handleChange('lifeExpectancy', parseInt(e.target.value))}
                />
                <Activity className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground/50" />
              </div>
            </div>
          </div>

          {/* Financials Section */}
          <div className="space-y-6">
            <div className="group">
              <div className="mb-3">
                <TooltipProvider>
                  <div className="flex items-center gap-2">
                    <Label htmlFor="currentCorpus" className="text-xs text-muted-foreground uppercase tracking-wider font-semibold group-hover:text-white/80 transition-colors">
                      Current Investments
                    </Label>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-3 w-3 text-muted-foreground/50 hover:text-white transition-colors" />
                      </TooltipTrigger>
                      <TooltipContent side="right" className="bg-[#222] border-[#333] text-white">
                        <p>Total accumulated savings & investments</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TooltipProvider>
              </div>
              <div className="relative">
                <SmartMoneyInput
                  id="currentCorpus"
                  className="cred-input h-14 text-xl font-mono pl-10 bg-[#1a1a1a] border-transparent hover:bg-[#222] focus:bg-[#222] focus:border-white/20 transition-all"
                  value={inputs.currentCorpus}
                  onChange={(val) => handleChange('currentCorpus', val)}
                />
                <div className="absolute left-3 top-4 h-6 w-6 rounded-full bg-white/5 flex items-center justify-center z-20 pointer-events-none">
                  <IndianRupee className="h-3.5 w-3.5 text-white/70" />
                </div>
              </div>
            </div>

            <div className="group">
              <div className="mb-3">
                <Label htmlFor="annualIncome" className="text-xs text-muted-foreground uppercase tracking-wider font-semibold group-hover:text-white/80 transition-colors">
                  Annual Income (Post-Tax)
                </Label>
              </div>
              <div className="relative">
                <SmartMoneyInput
                  id="annualIncome"
                  className="cred-input h-12 text-lg font-mono pl-10"
                  value={inputs.annualIncome}
                  onChange={(val) => handleChange('annualIncome', val)}
                />
                <div className="absolute left-3 top-3 h-6 w-6 rounded-full bg-white/5 flex items-center justify-center z-20 pointer-events-none">
                  <IndianRupee className="h-3.5 w-3.5 text-white/70" />
                </div>
              </div>
            </div>

            <div className="group">
              <div className="mb-3">
                <Label htmlFor="monthlyExpense" className="text-xs text-muted-foreground uppercase tracking-wider font-semibold group-hover:text-white/80 transition-colors">
                  Monthly Expenses
                </Label>
              </div>
              <div className="relative">
                <SmartMoneyInput
                  id="monthlyExpense"
                  className="cred-input h-12 text-lg font-mono pl-10 border-red-900/30 focus:border-red-500/50"
                  value={inputs.monthlyExpense}
                  onChange={(val) => handleChange('monthlyExpense', val)}
                />
                 <div className="absolute left-3 top-3 h-6 w-6 rounded-full bg-red-500/10 flex items-center justify-center z-20 pointer-events-none">
                  <IndianRupee className="h-3.5 w-3.5 text-red-400" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 bg-[#121212] shadow-2xl overflow-hidden">
        <CardHeader className="pb-4 pt-6">
          <CardTitle className="text-xl font-bold tracking-wide text-white/90">
            Growth & Strategy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-7">
          <div className="grid grid-cols-2 gap-5">
            <div className="group">
              <div className="mb-3">
                <Label htmlFor="roi" className="text-xs text-muted-foreground uppercase tracking-wider font-semibold group-hover:text-white/80 transition-colors">
                  ROI %
                </Label>
              </div>
              <div className="relative">
                <Input
                  id="roi"
                  type="number"
                  step="0.1"
                  className="cred-input h-12 text-lg font-mono pl-9 text-green-400"
                  value={inputs.roi}
                  onChange={(e) => handleChange('roi', parseFloat(e.target.value))}
                />
                <TrendingUp className="absolute left-3 top-3.5 h-5 w-5 text-green-500/50" />
              </div>
            </div>

            <div className="group">
              <div className="mb-3">
                <Label htmlFor="generalInflation" className="text-xs text-muted-foreground uppercase tracking-wider font-semibold group-hover:text-white/80 transition-colors">
                  Inflation %
                </Label>
              </div>
              <div className="relative">
                <Input
                  id="generalInflation"
                  type="number"
                  step="0.1"
                  className="cred-input h-12 text-lg font-mono pl-9 text-red-400"
                  value={inputs.generalInflation}
                  onChange={(e) => handleChange('generalInflation', parseFloat(e.target.value))}
                />
                <TrendingUp className="absolute left-3 top-3.5 h-5 w-5 text-red-500/50" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
