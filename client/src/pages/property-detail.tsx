import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  TrendingUp,
  Building2,
  Calendar,
  Shield,
  ArrowLeft,
  Info,
} from "lucide-react";
import { useState } from "react";
import type { Property } from "@shared/schema";
import { InvestmentCalculator } from "@/components/investment-calculator";

export default function PropertyDetail() {
  const { id } = useParams();
  const [shares, setShares] = useState(1);

  const { data: property, isLoading } = useQuery<Property>({
    queryKey: ["/api/properties", id],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen py-12">
        <div className="container px-4">
          <div className="animate-pulse space-y-8">
            <div className="h-8 w-32 bg-muted rounded" />
            <div className="h-96 bg-muted rounded" />
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-64 bg-muted rounded" />
              </div>
              <div className="h-96 bg-muted rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen py-12">
        <div className="container px-4 text-center">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <Link href="/properties">
            <Button variant="outline">Back to Properties</Button>
          </Link>
        </div>
      </div>
    );
  }

  const fundingPercentage = Number(property.currentFunding) / Number(property.totalValue) * 100;
  const investmentAmount = Number(property.pricePerShare) * shares;
  const minShares = Math.ceil(Number(property.minInvestment) / Number(property.pricePerShare));

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4">
        <div className="space-y-8">
          {/* Back Button */}
          <Link href="/properties">
            <Button variant="ghost" data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Properties
            </Button>
          </Link>

          {/* Property Image */}
          <div className="relative aspect-video lg:aspect-[21/9] rounded-lg overflow-hidden">
            <img
              src={property.imageUrl}
              alt={property.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 right-6 flex gap-2">
              {property.featured && (
                <Badge className="bg-gold text-white">Featured</Badge>
              )}
              <Badge variant={fundingPercentage >= 100 ? "default" : "secondary"}>
                {fundingPercentage >= 100 ? "Fully Funded" : `${fundingPercentage.toFixed(0)}% Funded`}
              </Badge>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Property Details */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h1 className="text-3xl font-bold mb-2" data-testid="text-property-name">
                  {property.name}
                </h1>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span data-testid="text-property-location">{property.location}</span>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">Total Value</p>
                    <p className="text-lg font-bold" data-testid="text-total-value">
                      AED {Number(property.totalValue).toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">Price/Share</p>
                    <p className="text-lg font-bold" data-testid="text-price-per-share">
                      AED {Number(property.pricePerShare).toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">Min. Investment</p>
                    <p className="text-lg font-bold">
                      AED {Number(property.minInvestment).toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-success/10 border-success/20">
                  <CardContent className="p-4">
                    <p className="text-xs text-success/80 mb-1">Target Yield</p>
                    <p className="text-lg font-bold text-success" data-testid="text-target-yield">
                      {Number(property.targetYield)}%
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>Property Description</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground" data-testid="text-description">
                    {property.description}
                  </p>
                  <Separator />
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <Building2 className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium">Property Type</p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {property.type}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-primary mt-1" />
                      <div>
                        <p className="font-medium">Listed Date</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(property.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Funding Progress */}
              <Card>
                <CardHeader>
                  <CardTitle>Funding Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current Funding</span>
                      <span className="font-medium" data-testid="text-current-funding">
                        AED {Number(property.currentFunding).toLocaleString()}
                      </span>
                    </div>
                    <Progress value={fundingPercentage} className="h-3" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>
                        {property.totalShares - property.availableShares} / {property.totalShares} shares sold
                      </span>
                      <span>{fundingPercentage.toFixed(1)}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Investment Card */}
            <div className="space-y-6">
              <Card className="sticky top-20">
                <CardHeader>
                  <CardTitle>Invest in this Property</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <InvestmentCalculator
                    property={property}
                    shares={shares}
                    onSharesChange={setShares}
                  />

                  <Button
                    className="w-full"
                    size="lg"
                    disabled={fundingPercentage >= 100 || shares < minShares}
                    data-testid="button-invest"
                  >
                    {fundingPercentage >= 100
                      ? "Fully Funded"
                      : `Invest AED ${investmentAmount.toLocaleString()}`}
                  </Button>

                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <p>
                        Minimum investment: {minShares} shares (AED {Number(property.minInvestment).toLocaleString()})
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Shield className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <p>
                        DFSA regulated investment. Subject to acquisition fee (1.5%), management fee (1%), and performance fee (7%).
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
