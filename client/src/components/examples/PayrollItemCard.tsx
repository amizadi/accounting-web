import { PayrollItemCard } from '../PayrollItemCard';

const mockPayrollItems = [
  {
    id: "1",
    code: "SAL001",
    title: "حقوق پایه",
    type: "earning" as const,
    calculationFormula: "base_salary",
    editable: false,
  },
  {
    id: "2",
    code: "OT001", 
    title: "اضافه کاری",
    type: "earning" as const,
    calculationFormula: "overtime_minutes * hourly_rate / 60",
    editable: true,
  },
  {
    id: "3",
    code: "INS001",
    title: "بیمه اجتماعی",
    type: "deduction" as const,
    calculationFormula: "gross_salary * 0.07",
    editable: false,
  },
  {
    id: "4",
    code: "TAX001",
    title: "مالیات حقوق",
    type: "deduction" as const,
    calculationFormula: "taxable_amount * tax_rate",
    editable: false,
  },
  {
    id: "5",
    code: "BON001",
    title: "پاداش عملکرد",
    type: "earning" as const,
    calculationFormula: "performance_score * base_bonus",
    editable: true,
  },
  {
    id: "6",
    code: "LOA001",
    title: "کسر مرخصی",
    type: "deduction" as const,
    calculationFormula: "unpaid_leave_hours * hourly_rate",
    editable: true,
  },
];

export default function PayrollItemCardExample() {
  const handleEdit = (id: string) => console.log('Edit payroll item:', id);
  const handleDelete = (id: string) => console.log('Delete payroll item:', id);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" dir="rtl">
      {mockPayrollItems.map((item) => (
        <PayrollItemCard
          key={item.id}
          payrollItem={item}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}