import type { SimulationYear } from '@/types';
import { formatIndianCurrency } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface BreakdownTableProps {
  data: SimulationYear[];
}

export function BreakdownTable({ data }: BreakdownTableProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full mt-6">
      <CollapsibleTrigger asChild>
        <Button variant="outline" className="w-full flex items-center justify-between">
          <span>Year-by-Year Breakdown</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              isOpen ? 'transform rotate-180' : ''
            }`}
          />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="mt-4">
        <div className="rounded-md border max-h-[500px] overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Age</TableHead>
                <TableHead className="w-[100px]">Status</TableHead>
                <TableHead className="text-right">Income</TableHead>
                <TableHead className="text-right">Expense</TableHead>
                <TableHead className="text-right">Corpus</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((year) => (
                <TableRow key={year.age}>
                  <TableCell className="font-medium">{year.age}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                        year.status === 'Working'
                          ? 'bg-green-500/10 text-green-500'
                          : 'bg-blue-500/10 text-blue-500'
                      }`}
                    >
                      {year.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {year.income > 0 ? formatIndianCurrency(year.income) : '-'}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {formatIndianCurrency(year.expense)}
                  </TableCell>
                  <TableCell
                    className={`text-right font-mono text-sm ${
                      year.corpus < 0 ? 'text-red-500' : 'text-green-500'
                    }`}
                  >
                    {formatIndianCurrency(year.corpus)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

