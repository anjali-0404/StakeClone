import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MapPin, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import type { Property } from "@shared/schema";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const fundingPercentage = Number(property.currentFunding) / Number(property.totalValue) * 100;
  const isFullyFunded = fundingPercentage >= 100;

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-transform duration-200" data-testid={`card-property-${property.id}`}>
      <div className="relative aspect-video overflow-hidden">
        <img
          src={property.imageUrl}
          alt={property.name}
          className="object-cover w-full h-full"
        />
        <div className="absolute top-4 right-4">
          {property.featured && (
            <Badge className="bg-gold text-white border-0" data-testid={`badge-featured-${property.id}`}>
              Featured
            </Badge>
          )}
        </div>
        <div className="absolute bottom-4 left-4">
          <Badge 
            variant={isFullyFunded ? "default" : "secondary"} 
            className="backdrop-blur-sm bg-background/80"
            data-testid={`badge-funding-${property.id}`}
          >
            {isFullyFunded ? "Fully Funded" : `${fundingPercentage.toFixed(0)}% Funded`}
          </Badge>
        </div>
      </div>

      <CardContent className="p-6 space-y-4">
        <div>
          <h3 className="font-semibold text-lg mb-1" data-testid={`text-name-${property.id}`}>
            {property.name}
          </h3>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1" />
            <span data-testid={`text-location-${property.id}`}>{property.location}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Total Value</p>
            <p className="font-semibold" data-testid={`text-value-${property.id}`}>
              AED {Number(property.totalValue).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Price/Share</p>
            <p className="font-semibold" data-testid={`text-price-${property.id}`}>
              AED {Number(property.pricePerShare).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-md bg-success/10">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-success" />
            <span className="text-sm font-medium">Target Yield</span>
          </div>
          <span className="text-lg font-bold text-success" data-testid={`text-yield-${property.id}`}>
            {Number(property.targetYield)}%
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Funding Progress</span>
            <span data-testid={`text-shares-${property.id}`}>
              {property.totalShares - property.availableShares}/{property.totalShares} shares
            </span>
          </div>
          <Progress value={fundingPercentage} className="h-2" />
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <Link href={`/properties/${property.id}`} className="w-full">
          <Button className="w-full" data-testid={`button-view-${property.id}`}>
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
