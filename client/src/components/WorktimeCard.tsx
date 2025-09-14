import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Edit, Eye, Trash2, User, TrendingUp, TrendingDown } from "lucide-react";

interface WorktimeCardProps {
  worktime: {
    id: string;
    employeeName: string;
    personnelNo: string;
    monthYear: string;
    workingDays: number;
    workingMinutesTotal: number;
    overtimeMinutes: number;
    underworkMinutes: number;
    leaveMinutesUsed: number;
    status: "pending" | "approved" | "rejected";
  };
  onEdit?: (id: string) => void;
  onView?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function WorktimeCard({ worktime, onEdit, onView, onDelete }: WorktimeCardProps) {
  const formatMinutesToHours = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toLocaleString('fa-IR')}:${mins.toString().padStart(2, '0')}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300";
      case "rejected":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300";
      default:
        return "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950 dark:text-yellow-300";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "approved":
        return "تایید شده";
      case "rejected":
        return "رد شده";
      default:
        return "در انتظار تایید";
    }
  };

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`card-worktime-${worktime.id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div className="text-right">
              <CardTitle className="text-lg">{worktime.employeeName}</CardTitle>
              <p className="text-sm text-muted-foreground">
                کد پرسنلی: {worktime.personnelNo}
              </p>
            </div>
          </div>
          <Badge className={getStatusColor(worktime.status)}>
            {getStatusLabel(worktime.status)}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-right">
            <span className="text-sm font-medium text-muted-foreground">دوره:</span>
            <p className="text-foreground">{worktime.monthYear}</p>
          </div>
          <div className="text-right">
            <span className="text-sm font-medium text-muted-foreground">روزهای کاری:</span>
            <p className="text-foreground">{worktime.workingDays.toLocaleString('fa-IR')} روز</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-muted rounded-md">
            <span className="text-sm text-muted-foreground">کل ساعات کاری:</span>
            <span className="font-medium">{formatMinutesToHours(worktime.workingMinutesTotal)}</span>
          </div>
          
          {worktime.overtimeMinutes > 0 && (
            <div className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-950 rounded-md">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-700 dark:text-green-300">اضافه کاری:</span>
              </div>
              <span className="font-medium text-green-700 dark:text-green-300">
                {formatMinutesToHours(worktime.overtimeMinutes)}
              </span>
            </div>
          )}
          
          {worktime.underworkMinutes > 0 && (
            <div className="flex items-center justify-between p-2 bg-red-50 dark:bg-red-950 rounded-md">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-red-600" />
                <span className="text-sm text-red-700 dark:text-red-300">کم کاری:</span>
              </div>
              <span className="font-medium text-red-700 dark:text-red-300">
                {formatMinutesToHours(worktime.underworkMinutes)}
              </span>
            </div>
          )}
          
          {worktime.leaveMinutesUsed > 0 && (
            <div className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-950 rounded-md">
              <span className="text-sm text-blue-700 dark:text-blue-300">مرخصی استفاده شده:</span>
              <span className="font-medium text-blue-700 dark:text-blue-300">
                {formatMinutesToHours(worktime.leaveMinutesUsed)}
              </span>
            </div>
          )}
        </div>
        
        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onView?.(worktime.id)}
            data-testid={`button-view-${worktime.id}`}
            className="hover-elevate"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit?.(worktime.id)}
            data-testid={`button-edit-${worktime.id}`}
            className="hover-elevate"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete?.(worktime.id)}
            data-testid={`button-delete-${worktime.id}`}
            className="hover-elevate text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}