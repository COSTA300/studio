
import { MainNav, BottomNav } from "@/components/layout/main-nav";
import { UserNav } from "@/components/layout/user-nav";
import { Logo } from "@/components/logo";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { VersionProvider } from "@/lib/hooks/use-version";
import { Chatbot } from "@/components/chatbot/chatbot";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <VersionProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            <MainNav />
          </SidebarContent>
          <SidebarFooter>
            <BottomNav />
          </SidebarFooter>
        </Sidebar>
        <div className="flex flex-col flex-1">
          <SidebarInset>
            <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <SidebarTrigger className="md:hidden" />
              <div className="flex-1" />
              <div className="relative md:grow-0">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                />
              </div>
              <ThemeToggle />
              <UserNav />
            </header>
            <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
                {children}
            </main>
          </SidebarInset>
          <Chatbot />
        </div>
      </SidebarProvider>
    </VersionProvider>
  );
}
