import MainNav from '@/components/main-nav';
import { UserMenu } from '@/components/user-menu';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Menu } from 'lucide-react';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6 text-primary"><rect width="256" height="256" fill="none"/><path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm-4.13,156.49a12,12,0,1,1,16.26-19l32.22-32.21a12,12,0,0,1,17,17l-32.22,32.22a12,12,0,0,1-19,0L91.87,132.22a12,12,0,1,1,17-17l15,15,36.1-36.11a12,12,0,1,1,17,17l-44.6,44.6a12,12,0,0,1-17,0l-24.1-24.1Z" fill="currentColor"/></svg>
              <span className="">PointCash Admin</span>
            </Link>
          </div>
          <div className="flex-1">
            <AdminNav />
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
           <SidebarTrigger className="shrink-0 md:hidden" asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SidebarTrigger>
          <div className="w-full flex-1">
            {/* Can add search here */}
          </div>
          <UserMenu />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}

// Re-using MainNav for simplicity. In a real app, this would be a dedicated AdminNav.
const AdminNav = () => (
  <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
    <Link href="/admin" className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary">
      Dashboard
    </Link>
    <Link href="/admin/users" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
      Users
    </Link>
    <Link href="/admin/offers" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
      Offers
    </Link>
    <Link href="/admin/rewards" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
      Rewards
    </Link>
     <Link href="/admin/settings" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
      Settings
    </Link>
  </nav>
);
