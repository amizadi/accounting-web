import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Calendar, DollarSign, Clock, FileText, Calculator, BarChart3, Settings } from "lucide-react";

export function PayrollLanding() {
  const mainFeatures = [
    {
      title: "تعریف سال مالی",
      description: "مدیریت سال‌های مالی و تقویم شمسی با تعطیلات سفارشی",
      icon: Calendar,
      href: "/fiscal-years",
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: "مدیریت پرسنل",
      description: "ثبت و مدیریت اطلاعات کامل کارکنان و مدارک آن‌ها",
      icon: Users,
      href: "/employees", 
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950",
    },
    {
      title: "آیتم‌های حقوقی",
      description: "تعریف پرداختی‌ها، کسورات و فرمول‌های محاسباتی",
      icon: DollarSign,
      href: "/payroll-items",
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
    {
      title: "احکام کارکنان",
      description: "صدور احکام حقوقی و تخصیص آیتم‌ها به کارکنان",
      icon: FileText,
      href: "/orders",
      color: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950",
    },
    {
      title: "محاسبه کارکرد",
      description: "ثبت ساعات کاری، اضافه‌کاری و مرخصی‌های ماهانه",
      icon: Clock,
      href: "/worktimes",
      color: "text-teal-600",
      bgColor: "bg-teal-50 dark:bg-teal-950",
    },
    {
      title: "محاسبه حقوق",
      description: "تولید فیش‌های حقوقی و پردازش حقوق ماهانه",
      icon: Calculator,
      href: "/payroll",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50 dark:bg-indigo-950",
    },
  ];

  const quickActions = [
    { title: "مشاهده گزارش‌ها", icon: BarChart3, href: "/reports" },
    { title: "تنظیمات سیستم", icon: Settings, href: "/settings" },
  ];

  return (
    <div className="space-y-8" dir="rtl">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">
          سیستم مدیریت حقوق و دستمزد
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          مدیریت کامل حقوق کارکنان با پشتیبانی از تقویم شمسی و محاسبات پیچیده حقوقی
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mainFeatures.map((feature, index) => (
          <Card key={index} className="hover-elevate transition-all duration-200 cursor-pointer group" data-testid={`card-feature-${index}`}>
            <CardHeader className="text-right">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
                <div className={`p-3 rounded-lg ${feature.bgColor}`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-right mb-4">
                {feature.description}
              </p>
              <Button 
                variant="outline" 
                className="w-full hover-elevate"
                onClick={() => console.log(`Navigate to ${feature.href}`)}
                data-testid={`button-feature-${index}`}
              >
                شروع کار
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader className="text-right">
          <CardTitle className="text-xl">دسترسی سریع</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-12 hover-elevate"
                onClick={() => console.log(`Navigate to ${action.href}`)}
                data-testid={`button-quick-${index}`}
              >
                <action.icon className="h-5 w-5 ml-2" />
                {action.title}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="text-center text-sm text-muted-foreground">
        <p>سیستم مدیریت حقوق و دستمزد - ویژه سازمان‌های ایرانی</p>
      </div>
    </div>
  );
}