'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function AdminNav() {
    const pathname = usePathname();
    const adminNavItems = [
        { href: '/admin', label: 'Dashboard' },
        { href: '/admin/users', label: 'Users' },
        { href: '/admin/offers', label: 'Offers' },
        { href: '/admin/rewards', label: 'Rewards' },
        { href: '/admin/settings', label: 'Settings' },
    ];

    return (
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {adminNavItems.map(item => (
                <Link 
                    key={item.href}
                    href={item.href} 
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${pathname === item.href ? 'bg-muted text-primary' : 'text-muted-foreground hover:text-primary'}`}
                >
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}
