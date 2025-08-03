'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart2,
  Cpu,
  Gift,
  LayoutGrid,
  Shield,
  User,
  Users,
  Wallet,
  Settings,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { mockUser } from '@/lib/data';
import { Separator } from './ui/separator';

const MainNav = () => {
  const pathname = usePathname();

  const userNavItems = [
    { href: '/earn', icon: LayoutGrid, label: 'Earn' },
    { href: '/cashout', icon: Gift, label: 'Cashout' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];

  const adminNavItems = [
    { href: '/admin', icon: BarChart2, label: 'Dashboard' },
    { href: '/admin/users', icon: Users, label: 'Users' },
    { href: '/admin/offers', icon: Cpu, label: 'Offers' },
    { href: '/admin/rewards', icon: Wallet, label: 'Rewards' },
    { href: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
            <Button variant="ghost" size="icon" className="h-10 w-10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6"><rect width="256" height="256" fill="none"/><path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm-4.13,156.49a12,12,0,1,1,16.26-19l32.22-32.21a12,12,0,0,1,17,17l-32.22,32.22a12,12,0,0,1-19,0L91.87,132.22a12,12,0,1,1,17-17l15,15,36.1-36.11a12,12,0,1,1,17,17l-44.6,44.6a12,12,0,0,1-17,0l-24.1-24.1Z" fill="currentColor"/></svg>
            </Button>
            <span className="text-lg font-semibold">PointCash</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {userNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
          <SidebarSeparator className="my-4" />
          <SidebarGroup>
            <SidebarGroupLabel>Admin</SidebarGroupLabel>
            {adminNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarGroup>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <Separator className="mb-2" />
          <div className="flex items-center gap-3 p-2">
             <Avatar className="h-10 w-10">
                <AvatarImage src={mockUser.avatar} />
                <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <span className="text-sm font-semibold">{mockUser.name}</span>
                <span className="text-xs text-muted-foreground">Level {mockUser.level}</span>
            </div>
          </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default MainNav;
