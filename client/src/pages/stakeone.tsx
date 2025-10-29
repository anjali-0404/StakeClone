import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, TrendingUp, Building2, Users } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import type { MarketplaceListing, Property } from "@shared/schema";

export default function StakeOne() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  const { data: listings, isLoading } = useQuery<
    (MarketplaceListing & { property: Property })[]
  >({
    queryKey: ["/api/marketplace/listings"],
  });

  const filteredListings = listings
    ?.filter((listing) =>
      listing.property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.property.location.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((listing) => listing.status === "active")
    .sort((a, b) => {
      if (sortBy === "price-low") {
        return Number(a.pricePerShare) - Number(b.pricePerShare);
      } else if (sortBy === "price-high") {
        return Number(b.pricePerShare) - Number(a.pricePerShare);
      } else {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4">
        <div className="space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4 pb-8">
            <Badge className="mx-auto bg-primary/10 text-primary border-primary/20">
              <TrendingUp className="h-3 w-3 mr-1" />
              Secondary Marketplace
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold">
              StakeOne Marketplace
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Buy and sell property shares from other investors. Exit your investments
              or acquire additional shares before property resale.
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Active Listings</p>
                    <p className="text-2xl font-bold" data-testid="stat-active-listings">
                      {filteredListings?.length || 0}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Liquidity Time</p>
                    <p className="text-2xl font-bold">7-14 Days</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Volume (YTD)</p>
                    <p className="text-2xl font-bold">AED 12.5M</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search listings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-marketplace"
              />
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-sort-marketplace">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Listings Grid */}
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="h-80 bg-muted animate-pulse rounded-md"
                />
              ))}
            </div>
          ) : filteredListings && filteredListings.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <Card
                  key={listing.id}
                  className="overflow-hidden hover-elevate active-elevate-2 transition-transform duration-200"
                  data-testid={`card-listing-${listing.id}`}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={listing.property.imageUrl}
                      alt={listing.property.name}
                      className="object-cover w-full h-full"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary text-primary-foreground">
                        For Sale
                      </Badge>
                    </div>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg">
                      {listing.property.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Building2 className="h-3 w-3 mr-1" />
                      {listing.property.location}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Shares Available</p>
                        <p className="text-lg font-bold" data-testid={`text-shares-${listing.id}`}>
                          {listing.sharesForSale}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Price per Share</p>
                        <p className="text-lg font-bold" data-testid={`text-price-${listing.id}`}>
                          AED {Number(listing.pricePerShare).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="p-3 rounded-md bg-muted/50">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-muted-foreground">Total Value</span>
                        <span className="text-sm font-semibold">
                          AED {(Number(listing.pricePerShare) * listing.sharesForSale).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-muted-foreground">Property Yield</span>
                        <span className="text-sm font-semibold text-success">
                          {Number(listing.property.targetYield)}%
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link href={`/properties/${listing.property.id}`} className="flex-1">
                        <Button variant="outline" className="w-full" size="sm" data-testid={`button-view-${listing.id}`}>
                          View Property
                        </Button>
                      </Link>
                      <Button className="flex-1" size="sm" data-testid={`button-buy-${listing.id}`}>
                        Buy Shares
                      </Button>
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Listed {new Date(listing.createdAt).toLocaleDateString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">No Listings Available</p>
              <p className="text-sm text-muted-foreground mb-4">
                Check back later for new opportunities in the secondary market
              </p>
              <Link href="/properties">
                <Button variant="outline">Browse Primary Properties</Button>
              </Link>
            </div>
          )}

          {/* Info Section */}
          <Card className="bg-muted/30">
            <CardHeader>
              <CardTitle>How StakeOne Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3">
                    1
                  </div>
                  <h3 className="font-semibold mb-2">Browse Listings</h3>
                  <p className="text-sm text-muted-foreground">
                    Find property shares listed by other investors looking to exit their positions.
                  </p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3">
                    2
                  </div>
                  <h3 className="font-semibold mb-2">Purchase Shares</h3>
                  <p className="text-sm text-muted-foreground">
                    Buy shares at the listed price with no acquisition fee (seller covers fees).
                  </p>
                </div>
                <div>
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3">
                    3
                  </div>
                  <h3 className="font-semibold mb-2">Start Earning</h3>
                  <p className="text-sm text-muted-foreground">
                    Immediately start receiving quarterly rental distributions from your new shares.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
