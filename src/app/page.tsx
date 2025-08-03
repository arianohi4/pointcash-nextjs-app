import { Button } from '@/components/ui/button';
import { Gem, ShieldCheck, Star } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto p-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold flex items-center gap-2">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6 text-primary"><rect width="256" height="256" fill="none"/><path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm-4.13,156.49a12,12,0,1,1,16.26-19l32.22-32.21a12,12,0,0,1,17,17l-32.22,32.22a12,12,0,0,1-19,0L91.87,132.22a12,12,0,1,1,17-17l15,15,36.1-36.11a12,12,0,1,1,17,17l-44.6,44.6a12,12,0,0,1-17,0l-24.1-24.1Z" fill="currentColor"/></svg>
          PointCash
        </Link>
        <nav className="flex items-center space-x-2 sm:space-x-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Sign Up</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow text-center py-20 lg:py-32 px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight">
          Your Gateway to Online Rewards
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Complete simple tasks, surveys, and offers to earn real cash, crypto, and gift cards. Get started in seconds.
        </p>
        <div className="flex justify-center items-center space-x-4">
          <Button size="lg" asChild className="shadow-lg shadow-primary/20">
            <Link href="/register">Get Started</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/earn">Explore Offers</Link>
          </Button>
        </div>
      </main>

      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works in 3 Easy Steps</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-card p-8 rounded-xl border border-border">
              <div className="flex justify-center items-center mb-4">
                <div className="bg-primary/20 p-3 rounded-full">
                    <Star className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">1. Create an Account</h3>
              <p className="text-muted-foreground">Join thousands of users by signing up for your free PointCash account.</p>
            </div>
            <div className="bg-card p-8 rounded-xl border border-border">
              <div className="flex justify-center items-center mb-4">
                 <div className="bg-primary/20 p-3 rounded-full">
                    <Gem className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">2. Complete Offers</h3>
              <p className="text-muted-foreground">Choose from hundreds of offers and surveys from our trusted partners.</p>
            </div>
            <div className="bg-card p-8 rounded-xl border border-border">
              <div className="flex justify-center items-center mb-4">
                 <div className="bg-primary/20 p-3 rounded-full">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">3. Get Paid Instantly</h3>
              <p className="text-muted-foreground">Cashout your earnings to PayPal, Bitcoin, Gift Cards, and more.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center py-8 text-muted-foreground">
        <p>© {new Date().getFullYear()} PointCash. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
