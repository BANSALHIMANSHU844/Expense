'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Wallet,
  Target,
  BarChartBig,
  Settings,
  PlusCircle,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { AddExpenseSheet } from '@/components/AddExpenseSheet';
import { Separator } from '@/components/ui/separator';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/expenses', label: 'Expenses', icon: Wallet },
  { href: '/budgets', label: 'Budgets', icon: Target },
  { href: '/reports', label: 'Reports', icon: BarChartBig },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = React.useState(false);

  const currentPage = navItems.find(item => pathname.startsWith(item.href))?.label || 'Settings';

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-3 p-2 font-headline text-lg font-semibold text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6"><path d="M4 4h16v16H4z"/><path d="M9 9h6v6H9z"/><path d="M9 1h6"/><path d="M9 23h6"/><path d="M1 9h2"/><path d="M1 15h2"/><path d="M21 9h2"/><path d="M21 15h2"/></svg>
            <span className="group-data-[collapsible=icon]:hidden">WalletWise</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Button
                variant="default"
                className="w-full justify-start"
                onClick={() => setSheetOpen(true)}
              >
                <PlusCircle />
                <span className="group-data-[collapsible=icon]:hidden">New Expense</span>
              </Button>
            </SidebarMenuItem>
            <Separator className="my-2" />
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="border-t border-border/20 text-foreground bg-primary/20 backdrop-blur-sm">
          <SidebarMenu>
            <SidebarMenuItem className="p-2 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
                <div className="w-full group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:h-10 p-2 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-full h-full text-foreground"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
                </div>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/settings" passHref>
                <SidebarMenuButton
                  isActive={pathname === '/settings'}
                  tooltip="Settings"
                  className="hover:bg-accent/80 data-[active=true]:bg-accent/90"
                >
                  <Settings />
                  <span className="group-data-[collapsible=icon]:hidden">Settings</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-primary/20 px-4 text-primary backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden hover:bg-primary/20" />
            <h1 className="font-headline text-2xl font-semibold text-primary">
              {currentPage}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => setSheetOpen(true)} size="sm" className="hidden sm:inline-flex" variant="secondary">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Expense
            </Button>
            <Button onClick={() => setSheetOpen(true)} size="icon" className="sm:hidden" variant="secondary">
              <PlusCircle className="h-4 w-4" />
              <span className="sr-only">Add Expense</span>
            </Button>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
      <AddExpenseSheet isOpen={isSheetOpen} onOpenChange={setSheetOpen} />
    </SidebarProvider>
  );
}
