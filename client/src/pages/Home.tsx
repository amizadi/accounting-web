import { PayrollDashboard } from "@/components/PayrollDashboard";
import { PayrollLanding } from "@/components/PayrollLanding";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock data for demonstration
const mockStats = {
  totalEmployees: 156,
  activeEmployees: 142,
  monthlyPayroll: 450000000, // 450 million IRR
  pendingPayrolls: 8,
  currentFiscalYear: "۱۴۰۳",
  workingDaysThisMonth: 22,
};

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="space-y-6" dir="rtl">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2" dir="rtl">
          <TabsTrigger value="dashboard" data-testid="tab-dashboard">
            داشبورد
          </TabsTrigger>
          <TabsTrigger value="modules" data-testid="tab-modules">
            ماژول‌ها
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="dashboard" className="space-y-6">
          <PayrollDashboard stats={mockStats} />
        </TabsContent>
        
        <TabsContent value="modules" className="space-y-6">
          <PayrollLanding />
        </TabsContent>
      </Tabs>
    </div>
  );
}