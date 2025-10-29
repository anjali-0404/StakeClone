import { Link } from "wouter";
import { Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">GetStake</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Democratizing property investment in Dubai. Invest from AED 500 in premium real estate.
            </p>
            <div className="flex flex-col space-y-1 text-xs text-muted-foreground">
              <p>Regulated by DFSA</p>
              <p>License No: F005879</p>
              <p>DIFC, Dubai, UAE</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/properties" className="hover:text-primary" data-testid="link-footer-properties">Properties</Link></li>
              <li><Link href="/stakeone" className="hover:text-primary" data-testid="link-footer-stakeone">StakeOne</Link></li>
              <li><Link href="/calculator" className="hover:text-primary" data-testid="link-footer-calculator">Calculator</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary" data-testid="link-footer-dashboard">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#how-it-works" className="hover:text-primary" data-testid="link-footer-how-it-works">How It Works</a></li>
              <li><a href="#fee-structure" className="hover:text-primary" data-testid="link-footer-fee-structure">Fee Structure</a></li>
              <li><a href="#documentation" className="hover:text-primary" data-testid="link-footer-documentation">Documentation</a></li>
              <li><a href="#faq" className="hover:text-primary" data-testid="link-footer-faq">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#terms" className="hover:text-primary" data-testid="link-footer-terms">Terms of Service</a></li>
              <li><a href="#privacy" className="hover:text-primary" data-testid="link-footer-privacy">Privacy Policy</a></li>
              <li><a href="#risk" className="hover:text-primary" data-testid="link-footer-risk">Risk Disclosure</a></li>
              <li><a href="#contact" className="hover:text-primary" data-testid="link-footer-contact">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} GetStake. All rights reserved.</p>
          <p className="mt-2 text-xs">
            Investment in real estate involves risks. Past performance is not indicative of future results.
            Please read our risk disclosure before investing.
          </p>
        </div>
      </div>
    </footer>
  );
}
