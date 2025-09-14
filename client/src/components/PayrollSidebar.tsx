import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Calendar,
  Users,
  DollarSign,
  FileText,
  Calculator,
  Clock,
  Settings,
  BarChart3,
} from "lucide-react";

const payrollMenuItems = [
  {
    title: "داشبورد حقوق و دستمزد",
    url: "/",
    icon: BarChart3,
  },
  {
    title: "تعریف سال مالی",
    url: "/fiscal-years",
    icon: Calendar,
  },
  {
    title: "اطلاعات پرسنل",
    url: "/employees",
    icon: Users,
  },
  {
    title: "آیتم‌های حقوقی",
    url: "/payroll-items",
    icon: DollarSign,
  },
  {
    title: "احکام کارکنان",
    url: "/orders",
    icon: FileText,
  },
  {
    title: "محاسبه کارکرد",
    url: "/worktimes",
    icon: Clock,
  },
  {
    title: "محاسبه حقوق",
    url: "/payroll",
    icon: Calculator,
  },
  {
    title: "تنظیمات سیستم",
    url: "/settings",
    icon: Settings,
  },
];

export function PayrollSidebar() {
  return (
    <Sidebar>
      <SidebarContent className="bg-sidebar">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground font-semibold text-base px-4 py-3">
            سیستم حقوق و دستمزد
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {payrollMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    data-testid={`nav-${item.title.replace(/\s+/g, '-')}`}
                    className="hover-elevate"
                  >
                    <a href={item.url} className="flex items-center gap-3 px-4 py-2 text-right">
                      <item.icon className="h-5 w-5 text-sidebar-foreground" />
                      <span className="text-sidebar-foreground">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}