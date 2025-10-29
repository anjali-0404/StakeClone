import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TrendingUp, Calculator as CalculatorIcon, Info } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Calculator() {
  const [investmentAmount, setInvestmentAmount] = useState(5000);
  const [targetYield, setTargetYield] = useState(7);
  const [holdingPeriod, setHoldingPeriod] = useState(5);

  const acquisitionFee = investmentAmount * 0.015; // 1.5%
  const totalInitialInvestment = investmentAmount + acquisitionFee;

  const annualGrossReturn = investmentAmount * (targetYield / 100);
  const managementFee = annualGrossReturn * 0.01; // 1% of gross
  const performanceFee = (annualGrossReturn - managementFee) * 0.07; // 7% of net
  const annualNetReturn = annualGrossReturn - managementFee - performanceFee;
  const netYield = (annualNetReturn / investmentAmount) * 100;

  const totalReturnsOverPeriod = annualNetReturn * holdingPeriod;
  const exitFee = investmentAmount * 0.025; // 2.5% exit fee
  const totalAfterExit = investmentAmount + totalReturnsOverPeriod - exitFee;
  const totalProfit = totalAfterExit - totalInitialInvestment;
  const totalROI = (totalProfit / totalInitialInvestment) * 100;

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4 max-w-6xl mx-auto">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <CalculatorIcon className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">
              Investment Calculator
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Calculate your potential returns from investing in Dubai real estate
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Controls */}
            <Card>
              <CardHeader>
                <CardTitle>Investment Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="investment">Investment Amount (AED)</Label>
                    <Input
                      id="investment"
                      type="number"
                      min={500}
                      step={500}
                      value={investmentAmount}
                      onChange={(e) => setInvestmentAmount(Math.max(500, parseInt(e.target.value) || 500))}
                      className="w-32 text-right font-mono"
                      data-testid="input-investment"
                    />
                  </div>
                  <Slider
                    min={500}
                    max={100000}
                    step={500}
                    value={[investmentAmount]}
                    onValueChange={([value]) => setInvestmentAmount(value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Minimum: AED 500 | Maximum: AED 100,000
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="yield">Target Annual Yield (%)</Label>
                    <Input
                      id="yield"
                      type="number"
                      min={4}
                      max={12}
                      step={0.1}
                      value={targetYield}
                      onChange={(e) => setTargetYield(Math.max(4, Math.min(12, parseFloat(e.target.value) || 7)))}
                      className="w-24 text-right font-mono"
                      data-testid="input-yield"
                    />
                  </div>
                  <Slider
                    min={4}
                    max={12}
                    step={0.1}
                    value={[targetYield]}
                    onValueChange={([value]) => setTargetYield(value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Typical range: 5% - 9%
                  </p>
                </div>

                <Separator />

                <div className="space-y-4">
                  <Label htmlFor="period">Holding Period (Years)</Label>
                  <Select
                    value={holdingPeriod.toString()}
                    onValueChange={(value) => setHoldingPeriod(parseInt(value))}
                  >
                    <SelectTrigger data-testid="select-period">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Year</SelectItem>
                      <SelectItem value="2">2 Years</SelectItem>
                      <SelectItem value="3">3 Years</SelectItem>
                      <SelectItem value="5">5 Years</SelectItem>
                      <SelectItem value="10">10 Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            <div className="space-y-6">
              {/* Annual Returns */}
              <Card className="bg-success/10 border-success/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-success" />
                    Annual Returns
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Gross Rental Income</p>
                      <p className="text-lg font-semibold">
                        AED {annualGrossReturn.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Management Fee (1%)</p>
                      <p className="text-lg font-semibold text-danger">
                        -AED {managementFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Performance Fee (7%)</p>
                      <p className="text-lg font-semibold text-danger">
                        -AED {performanceFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div className="col-span-2 pt-2 border-t border-success/20">
                      <p className="text-sm text-muted-foreground">Net Annual Return</p>
                      <p className="text-2xl font-bold text-success" data-testid="text-annual-net">
                        AED {annualNetReturn.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                      <p className="text-sm text-success">
                        {netYield.toFixed(2)}% net yield
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Total Returns */}
              <Card>
                <CardHeader>
                  <CardTitle>Total Returns ({holdingPeriod} {holdingPeriod === 1 ? 'Year' : 'Years'})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Initial Investment</span>
                      <span className="font-medium">AED {investmentAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Acquisition Fee (1.5%)</span>
                      <span className="font-medium text-danger">
                        +AED {acquisitionFee.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Initial Investment</span>
                      <span className="font-semibold">
                        AED {totalInitialInvestment.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Total Rental Income</span>
                      <span className="font-medium text-success">
                        +AED {totalReturnsOverPeriod.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Exit Fee (2.5%)</span>
                      <span className="font-medium text-danger">
                        -AED {exitFee.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-baseline pt-2">
                      <span className="text-lg font-medium">Total Value</span>
                      <span className="text-2xl font-bold" data-testid="text-total-value">
                        AED {totalAfterExit.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-lg font-medium">Total Profit</span>
                      <span className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-success' : 'text-danger'}`} data-testid="text-total-profit">
                        {totalProfit >= 0 ? '+' : ''}AED {totalProfit.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-lg font-medium">Total ROI</span>
                      <span className={`text-2xl font-bold ${totalROI >= 0 ? 'text-success' : 'text-danger'}`} data-testid="text-total-roi">
                        {totalROI >= 0 ? '+' : ''}{totalROI.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Fee Disclaimer */}
              <Card className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-muted-foreground space-y-2">
                      <p className="font-medium text-foreground">Fee Structure:</p>
                      <ul className="space-y-1 pl-4">
                        <li>• Acquisition Fee: 1.5% of investment</li>
                        <li>• Management Fee: 1% of gross rental income (annual)</li>
                        <li>• Performance Fee: 7% of net rental income</li>
                        <li>• Exit Fee: 2.5% on property resale or liquidation</li>
                      </ul>
                      <p className="text-xs pt-2">
                        Calculations are estimates. Actual returns may vary based on property performance and market conditions.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Link href="/properties">
                <Button className="w-full" size="lg" data-testid="button-start-investing">
                  Start Investing Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
