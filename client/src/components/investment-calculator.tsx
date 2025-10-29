import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { TrendingUp, Percent } from "lucide-react";
import type { Property } from "@shared/schema";

interface InvestmentCalculatorProps {
  property: Property;
  shares: number;
  onSharesChange: (shares: number) => void;
}

export function InvestmentCalculator({
  property,
  shares,
  onSharesChange,
}: InvestmentCalculatorProps) {
  const pricePerShare = Number(property.pricePerShare);
  const targetYield = Number(property.targetYield);

  const investmentAmount = pricePerShare * shares;
  const acquisitionFee = investmentAmount * 0.015; // 1.5%
  const totalInvestment = investmentAmount + acquisitionFee;

  const annualGrossReturn = investmentAmount * (targetYield / 100);
  const managementFee = annualGrossReturn * 0.01; // 1%
  const performanceFee = (annualGrossReturn - managementFee) * 0.07; // 7%
  const annualNetReturn = annualGrossReturn - managementFee - performanceFee;
  const quarterlyReturn = annualNetReturn / 4;

  const maxShares = Math.min(property.availableShares, 100);
  const minShares = Math.ceil(Number(property.minInvestment) / pricePerShare);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="shares">Number of Shares</Label>
          <div className="flex gap-4">
            <Input
              id="shares"
              type="number"
              min={minShares}
              max={maxShares}
              value={shares}
              onChange={(e) => onSharesChange(Math.max(minShares, Math.min(maxShares, parseInt(e.target.value) || minShares)))}
              className="font-mono text-lg"
              data-testid="input-shares"
            />
            <div className="flex flex-col justify-center">
              <p className="text-xs text-muted-foreground">Available</p>
              <p className="text-sm font-semibold">{property.availableShares}</p>
            </div>
          </div>
        </div>

        <Slider
          min={minShares}
          max={maxShares}
          step={1}
          value={[shares]}
          onValueChange={([value]) => onSharesChange(value)}
          className="py-4"
        />

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Investment</p>
            <p className="font-semibold" data-testid="text-investment-amount">
              AED {investmentAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Acq. Fee (1.5%)</p>
            <p className="font-semibold" data-testid="text-acquisition-fee">
              AED {acquisitionFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        <Separator />

        <div>
          <p className="text-muted-foreground mb-1">Total Investment</p>
          <p className="text-2xl font-bold" data-testid="text-total-investment">
            AED {totalInvestment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      <Card className="bg-success/10 border-success/20">
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-success" />
            <span className="font-semibold">Projected Returns</span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="text-sm text-muted-foreground">Quarterly Income</span>
              <span className="text-lg font-bold text-success" data-testid="text-quarterly-return">
                AED {quarterlyReturn.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <div className="flex justify-between items-baseline">
              <span className="text-sm text-muted-foreground">Annual Income</span>
              <span className="text-lg font-bold text-success" data-testid="text-annual-return">
                AED {annualNetReturn.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>

            <Separator className="bg-success/20" />

            <div className="flex justify-between items-baseline">
              <span className="text-sm text-muted-foreground">Net Yield</span>
              <div className="flex items-center gap-1">
                <Percent className="h-4 w-4 text-success" />
                <span className="text-xl font-bold text-success" data-testid="text-net-yield">
                  {((annualNetReturn / investmentAmount) * 100).toFixed(2)}%
                </span>
              </div>
            </div>
          </div>

          <div className="text-xs text-muted-foreground space-y-1 pt-2">
            <p>After deducting:</p>
            <ul className="space-y-0.5 pl-4">
              <li>• Management fee: 1%</li>
              <li>• Performance fee: 7%</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
