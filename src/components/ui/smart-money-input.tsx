import * as React from "react";
import { Input } from "@/components/ui/input";
import { formatIndianCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface SmartMoneyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: number;
  onChange: (value: number) => void;
}

export function SmartMoneyInput({ value, onChange, className, ...props }: SmartMoneyInputProps) {
  const [displayValue, setDisplayValue] = React.useState("");
  const [isFocused, setIsFocused] = React.useState(false);

  // Initialize/Update display value
  React.useEffect(() => {
    if (!isFocused) {
      if (value === 0) setDisplayValue("");
      else {
        // Format with commas for better readability when not focused
        setDisplayValue(value.toLocaleString('en-IN'));
      }
    }
  }, [value, isFocused]);

  const parseValue = (val: string): number => {
    // Remove commas and spaces
    const cleanVal = val.toLowerCase().replace(/,/g, '').replace(/ /g, '');

    if (cleanVal === '') return 0;

    let multiplier = 1;
    let numberPart = cleanVal;

    if (cleanVal.includes('cr')) {
      multiplier = 10000000;
      numberPart = cleanVal.replace('cr', '');
    } else if (cleanVal.includes('l')) {
      multiplier = 100000;
      numberPart = cleanVal.replace('l', '');
    } else if (cleanVal.includes('k')) {
      multiplier = 1000;
      numberPart = cleanVal.replace('k', '');
    }

    const parsed = parseFloat(numberPart);
    return isNaN(parsed) ? 0 : parsed * multiplier;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    setDisplayValue(newVal);

    const parsed = parseValue(newVal);
    onChange(parsed);
  };

  const handleFocus = () => {
    setIsFocused(true);
    // Optional: On focus, strip commas? Or keep them?
    // Usually easier to edit if we strip commas, but user might want to see them.
    // Let's strip formatting to allow easy editing of raw numbers or suffixes
    if (value > 0) {
      setDisplayValue(value.toString());
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Effect will trigger and format it
  };

  // Helper text to show what the parsed value means
  const formattedHelper = value > 0 ? formatIndianCurrency(value) : null;

  return (
    <div className="relative w-full group/input">
      <Input
        {...props}
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={handleFocus}
        className={cn(className, "pr-20")} // Extra padding for the badge
        placeholder="e.g. 50L, 1.5Cr"
      />
      {formattedHelper && (
        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none z-10">
          <span className="text-[10px] font-mono font-bold text-emerald-400 bg-[#111] border border-white/10 px-1.5 py-0.5 rounded shadow-sm">
            {formattedHelper}
          </span>
        </div>
      )}
    </div>
  );
}

