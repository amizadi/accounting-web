import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, DollarSign, Calendar, FileText, TrendingUp, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  monthlyPayroll: number;
  pendingPayrolls: number;
  currentFiscalYear: string;
  workingDaysThisMonth: number;
}

interface PayrollDashboardProps {
  stats: DashboardStats;
}

export function PayrollDashboard({ stats }: PayrollDashboardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fa-IR', {
      style: 'currency',
      currency: 'IRR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const statsCards = [
    {
      title: "تعداد کل کارکنان",
      value: stats.totalEmployees.toLocaleString('fa-IR'),
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: "کارکنان فعال",
      value: stats.activeEmployees.toLocaleString('fa-IR'),
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950",
    },
    {
      title: "حقوق ماهانه",
      value: formatCurrency(stats.monthlyPayroll),
      icon: DollarSign,
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
    {
      title: "فیش‌های در انتظار",
      value: stats.pendingPayrolls.toLocaleString('fa-IR'),
      icon: FileText,
      color: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950",
    },
    {
      title: "سال مالی جاری",
      value: stats.currentFiscalYear,
      icon: Calendar,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50 dark:bg-indigo-950",
    },
    {
      title: "روزهای کاری ماه",
      value: stats.workingDaysThisMonth.toLocaleString('fa-IR'),
      icon: Clock,
      color: "text-teal-600",
      bgColor: "bg-teal-50 dark:bg-teal-950",
    },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <div className="text-right">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          داشبورد حقوق و دستمزد
        </h2>
        <p className="text-muted-foreground">
          نمای کلی از وضعیت حقوق و دستمزد سازمان
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsCards.map((stat, index) => (
          <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-stat-${index}`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-right">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-md ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-right text-foreground">
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="text-right">اعلانات مهم</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-md">
              <div className="text-right">
                <p className="font-medium">پردازش حقوق ماه جاری</p>
                <p className="text-sm text-muted-foreground">
                  ۱۵ روز تا پایان مهلت
                </p>
              </div>
              <Badge variant="outline">در حال انجام</Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-muted rounded-md">
              <div className="text-right">
                <p className="font-medium">بروزرسانی اطلاعات بیمه</p>
                <p className="text-sm text-muted-foreground">
                  ۳ کارمند نیاز به بروزرسانی دارند
                </p>
              </div>
              <Badge variant="destructive">ضروری</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="text-right">فعالیت‌های اخیر</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-3 border-r-4 border-primary bg-muted/50 rounded-md">
              <div className="text-right flex-1">
                <p className="font-medium">ایجاد حکم جدید</p>
                <p className="text-sm text-muted-foreground">
                  احمد محمدی - افزایش حقوق
                </p>
              </div>
              <span className="text-xs text-muted-foreground">۲ ساعت پیش</span>
            </div>
            
            <div className="flex items-center gap-3 p-3 border-r-4 border-green-500 bg-muted/50 rounded-md">
              <div className="text-right flex-1">
                <p className="font-medium">تایید کارکرد ماهانه</p>
                <p className="text-sm text-muted-foreground">
                  ۲۵ نفر - آذر ماه ۱۴۰۳
                </p>
              </div>
              <span className="text-xs text-muted-foreground">۴ ساعت پیش</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}