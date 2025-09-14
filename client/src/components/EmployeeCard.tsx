import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Eye, Trash2, Phone, Mail, User } from "lucide-react";

interface EmployeeCardProps {
  employee: {
    id: string;
    personnelNo: string;
    firstName: string;
    lastName: string;
    nationalId: string;
    phoneMobile?: string;
    email?: string;
    jobTitle?: string;
    photoUrl?: string;
    active: boolean;
  };
  onEdit?: (id: string) => void;
  onView?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function EmployeeCard({ employee, onEdit, onView, onDelete }: EmployeeCardProps) {
  const fullName = `${employee.firstName} ${employee.lastName}`;
  
  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`card-employee-${employee.id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              {employee.photoUrl && (
                <AvatarImage src={employee.photoUrl} alt={fullName} />
              )}
              <AvatarFallback>
                <User className="h-6 w-6" />
              </AvatarFallback>
            </Avatar>
            <div className="text-right">
              <h3 className="font-semibold text-foreground">{fullName}</h3>
              <p className="text-sm text-muted-foreground">
                کد پرسنلی: {employee.personnelNo}
              </p>
            </div>
          </div>
          <Badge variant={employee.active ? "default" : "secondary"}>
            {employee.active ? "فعال" : "غیرفعال"}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="font-medium">کد ملی:</span>
            <span>{employee.nationalId}</span>
          </div>
          
          {employee.jobTitle && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="font-medium">سمت:</span>
              <span>{employee.jobTitle}</span>
            </div>
          )}
          
          {employee.phoneMobile && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>{employee.phoneMobile}</span>
            </div>
          )}
          
          {employee.email && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>{employee.email}</span>
            </div>
          )}
        </div>
        
        <div className="flex justify-end gap-2 pt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onView?.(employee.id)}
            data-testid={`button-view-${employee.id}`}
            className="hover-elevate"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit?.(employee.id)}
            data-testid={`button-edit-${employee.id}`}
            className="hover-elevate"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete?.(employee.id)}
            data-testid={`button-delete-${employee.id}`}
            className="hover-elevate text-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}