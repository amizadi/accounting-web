import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DollarSign, Edit, Trash2, Calculator } from "lucide-react";

interface PayrollItemCardProps {
  payrollItem: {
    id: string;
    code: string;
    title: string;
    type: "earning" | "deduction" | "other";
    calculationFormula?: string;
    editable: boolean;
  };
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function PayrollItemCard({ payrollItem, onEdit, onDelete }: PayrollItemCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "earning":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300";
      case "deduction":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300";
      default:
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "earning":
        return "پرداختی";
      case "deduction":
        return "کسری";
      default:
        return "سایر";
    }
  };

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`card-payroll-item-${payrollItem.id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <div className="text-right">
              <CardTitle className="text-lg">{payrollItem.title}</CardTitle>
              <p className="text-sm text-muted-foreground">
                کد: {payrollItem.code}
              </p>
            </div>
          </div>
          <Badge className={getTypeColor(payrollItem.type)}>
            {getTypeLabel(payrollItem.type)}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {payrollItem.calculationFormula && (
          <div className="p-3 bg-muted rounded-md">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">فرمول محاسبه:</span>
            </div>
            <code className="text-sm text-foreground bg-background px-2 py-1 rounded">
              {payrollItem.calculationFormula}
            </code>
          </div>
        )}
        
        <div className="flex justify-end gap-2 pt-2">
          {payrollItem.editable && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit?.(payrollItem.id)}
                data-testid={`button-edit-${payrollItem.id}`}
                className="hover-elevate"
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete?.(payrollItem.id)}
                data-testid={`button-delete-${payrollItem.id}`}
                className="hover-elevate text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </>
          )}
          {!payrollItem.editable && (
            <Badge variant="secondary" className="text-xs">
              غیرقابل ویرایش
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}