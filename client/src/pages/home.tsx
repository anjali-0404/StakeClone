import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  Building2,
  Shield,
  TrendingUp,
  Users,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import heroImage from "@assets/generated_images/Dubai_skyline_hero_background_5ef50814.png";

export default function Home() {
  const features = [
    {
      icon: Building2,
      title: "Premium Properties",
      description: "Invest in hand-picked Dubai real estate with verified ownership and documentation.",
    },
    {
      icon: Shield,
      title: "DFSA Regulated",
      description: "Fully licensed and regulated by the Dubai Financial Services Authority.",
    },
    {
      icon: TrendingUp,
      title: "7% Average Yield",
      description: "Earn quarterly rental income with competitive returns on your investment.",
    },
    {
      icon: Users,
      title: "Low Entry Point",
      description: "Start investing from just AED 500 with fractional ownership.",
    },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Create Account",
      description: "Sign up and complete our simple KYC verification process.",
    },
    {
      step: "2",
      title: "Browse Properties",
      description: "Explore vetted Dubai properties with detailed investment metrics.",
    },
    {
      step: "3",
      title: "Invest",
      description: "Purchase fractional shares starting from AED 500 per property.",
    },
    {
      step: "4",
      title: "Earn Returns",
      description: "Receive quarterly rental income directly to your account.",
    },
  ];

  const stats = [
    { value: "AED 250M+", label: "Total Invested" },
    { value: "5,000+", label: "Active Investors" },
    { value: "45+", label: "Properties" },
    { value: "7.2%", label: "Avg. Yield" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        </div>

        <div className="relative container px-4 py-20 text-center space-y-8">
          <Badge className="mx-auto bg-primary/10 text-primary border-primary/20" data-testid="badge-dfsa">
            <Shield className="h-3 w-3 mr-1" />
            DFSA Regulated | License F005879
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
            Invest in Dubai Real Estate from{" "}
            <span className="text-primary">AED 500</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Fractional ownership in premium Dubai properties. Earn quarterly returns with as little as AED 500.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/properties">
              <Button size="lg" className="w-full sm:w-auto" data-testid="button-browse-properties">
                Browse Properties
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/calculator">
              <Button size="lg" variant="outline" className="w-full sm:w-auto backdrop-blur-sm" data-testid="button-calculate-returns">
                Calculate Returns
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap gap-8 justify-center pt-8 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <span>Minimum AED 500</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <span>Quarterly Returns</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              <span>Secondary Market</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <p className="text-3xl md:text-4xl font-bold text-primary" data-testid={`stat-value-${index}`}>
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose GetStake?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A secure, transparent platform for fractional real estate investment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start investing in Dubai real estate in four simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border">
                    <ChevronRight className="absolute -right-2 -top-3 h-6 w-6 text-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container px-4">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Start Investing?
              </h2>
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                Join thousands of investors building wealth through Dubai real estate.
                Start with as little as AED 500 today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/properties">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto" data-testid="button-cta-browse">
                    Browse Properties
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary-foreground/20 hover:bg-primary-foreground/10" data-testid="button-cta-learn">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
