import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { PayrollSidebar } from "@/components/PayrollSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          {/* Placeholder routes for different modules */}
          <Route path="/fiscal-years" component={() => <div className="p-6 text-center text-muted-foreground" dir="rtl">ماژول تعریف سال مالی - در حال توسعه</div>} />
          <Route path="/employees" component={() => <div className="p-6 text-center text-muted-foreground" dir="rtl">ماژول مدیریت پرسنل - در حال توسعه</div>} />
          <Route path="/payroll-items" component={() => <div className="p-6 text-center text-muted-foreground" dir="rtl">ماژول آیتم‌های حقوقی - در حال توسعه</div>} />
          <Route path="/orders" component={() => <div className="p-6 text-center text-muted-foreground" dir="rtl">ماژول احکام کارکنان - در حال توسعه</div>} />
          <Route path="/worktimes" component={() => <div className="p-6 text-center text-muted-foreground" dir="rtl">ماژول محاسبه کارکرد - در حال توسعه</div>} />
          <Route path="/payroll" component={() => <div className="p-6 text-center text-muted-foreground" dir="rtl">ماژول محاسبه حقوق - در حال توسعه</div>} />
          <Route path="/settings" component={() => <div className="p-6 text-center text-muted-foreground" dir="rtl">تنظیمات سیستم - در حال توسعه</div>} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function PayrollApp() {
  const { isAuthenticated, isLoading, user } = useAuth();
  
  // Custom sidebar width for Persian payroll application
  const style = {
    "--sidebar-width": "20rem",       // 320px for better Persian text
    "--sidebar-width-icon": "4rem",   // default icon width
  };

  if (isLoading || !isAuthenticated) {
    return <Router />;
  }

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full" dir="rtl">
        <PayrollSidebar />
        <div className="flex flex-col flex-1">
          <DashboardHeader user={user as any} />
          <main className="flex-1 overflow-hidden p-6">
            <Router />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <PayrollApp />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
