import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogIn, Shield, Users, Calculator, FileText, Clock } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: Users,
      title: "مدیریت پرسنل",
      description: "ثبت و مدیریت کامل اطلاعات کارکنان",
    },
    {
      icon: Calculator,
      title: "محاسبات حقوقی",
      description: "محاسبه دقیق حقوق با فرمول‌های پیچیده",
    },
    {
      icon: FileText,
      title: "تولید فیش حقوقی",
      description: "تولید و چاپ فیش‌های حقوقی استاندارد",
    },
    {
      icon: Clock,
      title: "محاسبه کارکرد",
      description: "ثبت ساعات کاری و محاسبه اضافه‌کاری",
    },
    {
      icon: Shield,
      title: "امنیت بالا",
      description: "حفاظت کامل از اطلاعات حساس کارکنان",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5" dir="rtl">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-primary rounded-full">
              <Calculator className="h-12 w-12 text-primary-foreground" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold text-foreground">
            سیستم مدیریت حقوق و دستمزد
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            راه‌حل کامل و حرفه‌ای برای مدیریت حقوق کارکنان با پشتیبانی کامل از تقویم شمسی 
            و محاسبات پیچیده حقوقی مطابق با قوانین کار ایران
          </p>
          
          <div className="flex justify-center pt-8">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 hover-elevate"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-login"
            >
              <LogIn className="h-6 w-6 ml-3" />
              ورود به سیستم
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate transition-all duration-300 text-center" data-testid={`feature-${index}`}>
              <CardHeader className="pb-4">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <Card className="bg-primary text-primary-foreground mb-16">
          <CardContent className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">۹۹٪</div>
                <div className="text-primary-foreground/80">دقت محاسبات</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">۲۴/۷</div>
                <div className="text-primary-foreground/80">پشتیبانی</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">۱۰۰٪</div>
                <div className="text-primary-foreground/80">امنیت اطلاعات</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold text-foreground">
            آماده شروع هستید؟
          </h2>
          <p className="text-lg text-muted-foreground">
            همین حالا وارد سیستم شوید و مدیریت حقوق کارکنان خود را آغاز کنید
          </p>
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 py-6 hover-elevate"
            onClick={() => window.location.href = "/api/login"}
            data-testid="button-login-cta"
          >
            <LogIn className="h-6 w-6 ml-3" />
            ورود به سیستم
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © ۱۴۰۳ سیستم مدیریت حقوق و دستمزد - تمامی حقوق محفوظ است
          </p>
        </div>
      </div>
    </div>
  );
}