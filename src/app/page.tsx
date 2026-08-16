import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, BarChart2, ShieldCheck, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 -left-1/4 w-1/2 h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-0 -right-1/4 w-1/2 h-[500px] bg-emerald-500/10 rounded-full blur-[120px] -z-10 animate-pulse-slow" style={{ animationDelay: "2s" }}></div>

      <header className="sticky top-0 z-50 w-full glassmorphism">
        <div className="container flex h-16 items-center justify-between mx-auto px-4">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            <Leaf className="h-6 w-6" />
            <span>CarbonZero</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/login?demo=true">
              <Button>Try Demo</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 pt-24 pb-16 md:pt-32 md:pb-24 text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto mb-6">
            Your Carbon Footprint Has a Story. <span className="text-primary bg-gradient-to-r from-primary to-emerald-400 bg-clip-text text-transparent">Let&apos;s Change It.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Track your everyday impact, understand where your emissions come from, and use AI-powered recommendations to reduce your footprint.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-lg hover:scale-105 transition-transform shadow-lg shadow-primary/25">
                Start Tracking <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login?demo=true">
              <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-lg hover:bg-primary/5 transition-colors">
                Explore Demo
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-muted/30 py-16 md:py-24 border-t relative">
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="flex flex-col items-center text-center p-8 bg-background/80 backdrop-blur-sm rounded-2xl border border-border/50 hover-card-effect animate-slide-up" style={{ animationDelay: "0.3s", opacity: 0 }}>
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-5 ring-4 ring-primary/5">
                  <BarChart2 className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Measure</h3>
                <p className="text-muted-foreground leading-relaxed">Easily track your daily activities across transport, food, energy, and shopping with smart calculators.</p>
              </div>
              <div className="flex flex-col items-center text-center p-8 bg-background/80 backdrop-blur-sm rounded-2xl border border-border/50 hover-card-effect animate-slide-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-5 ring-4 ring-primary/5">
                  <Globe className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Understand</h3>
                <p className="text-muted-foreground leading-relaxed">Visualize your impact with detailed interactive analytics and understand your biggest carbon hotspots.</p>
              </div>
              <div className="flex flex-col items-center text-center p-8 bg-background/80 backdrop-blur-sm rounded-2xl border border-border/50 hover-card-effect animate-slide-up" style={{ animationDelay: "0.5s", opacity: 0 }}>
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-5 ring-4 ring-primary/5">
                  <ShieldCheck className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Reduce</h3>
                <p className="text-muted-foreground leading-relaxed">Get personalized AI recommendations, set goals, and participate in community challenges to lower emissions.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 md:py-12 mt-auto">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-2 font-bold text-primary">
            <Leaf className="h-5 w-5" />
            <span>CarbonZero</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built for a sustainable future. Measure, understand, and reduce.
          </p>
        </div>
      </footer>
    </div>
  );
}
