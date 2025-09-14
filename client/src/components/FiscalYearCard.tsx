import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Edit, Trash2, Settings } from "lucide-react";

interface FiscalYearCardProps {
  fiscalYear: {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
    monthsCount: number;
    isActive?: boolean;
  };
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onConfigureCalendar?: (id: string) => void;
}

export function FiscalYearCard({ fiscalYear, onEdit, onDelete, onConfigureCalendar }: FiscalYearCardProps) {
  const formatDate = (dateString: string) => {
    // Convert ISO date to Persian date display
    const date = new Date(dateString);
    return date.toLocaleDateString('fa-IR');
  };

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`card-fiscal-year-${fiscalYear.id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="h-6 w-6 text-primary" />
            <div className="text-right">
              <CardTitle className="text-lg">{fiscalYear.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {fiscalYear.monthsCount} ماه
              </p>
            </div>
          </div>
          {fiscalYear.isActive && (
            <Badge variant="default">سال جاری</Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="text-right">
            <span className="font-medium text-muted-foreground">تاریخ شروع:</span>
            <p className="text-foreground">{formatDate(fiscalYear.startDate)}</p>
          </div>
          <div className="text-right">
            <span className="font-medium text-muted-foreground">تاریخ پایان:</span>
            <p className="text-foreground">{formatDate(fiscalYear.endDate)}</p>
          </div>
        </div>
        
        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onConfigureCalendar?.(fiscalYear.id)}
            data-testid={`button-configure-${fiscalYear.id}`}
            className="hover-elevate"
          >
            <Settings className="h-4 w-4 ml-2" />
            تعریف تقویم
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit?.(fiscalYear.id)}
            data-testid={`button-edit-${fiscalYear.id}`}
            className="hover-elevate"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete?.(fiscalYear.id)}
            data-testid={`button-delete-${fiscalYear.id}`}
            className="hover-elevate text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}