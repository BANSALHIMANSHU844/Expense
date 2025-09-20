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
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7"><path d="M21.4 16.6 16 15.5l-1-2-4 1-4-1-1 2-5.4 1.1.5 1.6 4.9-1 1-2.1 2.1.5 1.9 1.9.5 2.1 2.1-.5 1 2.1 4.9 1 .5-1.6zM7.8 12.7 7 15.1l-1.4-1.4-1.2 3.4 2.3.8 1.3-4.1.6 1.1 1.2-3.4-2-1.2zM19.1 19.3l-2.3.8-1.2-3.4-.6 1.1 1.3-4.1 2.3.8-1.3 4.1.7 1.5zM12 10.5a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-1zm-1-2a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1zm5 2a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-1zm-1-2a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1z"></path></svg>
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
             <SidebarMenuItem className="p-2 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
                <div className="w-full group-data-[collapsible=icon]:w-10 group-data-[collapsible=icon]:h-10 p-2 rounded-lg bg-primary/10 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="w-full h-full text-primary"><path d="M15.5 14h-5a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5Z"/><path d="M18 14h1a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2"/><path d="M10 14v2a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2"/><path d="m14 18.5-3-1.5-3 1.5"/><path d="M12 12h.01"/><path d="M12 9h.01"/></svg>
                </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="border-t border-border/20 text-foreground bg-primary/20 backdrop-blur-sm">
          <SidebarMenu>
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
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-primary/20 px-4 text-primary backdrop-blur-sm md:px-6">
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
