import { FiscalYearCard } from '../FiscalYearCard';

const mockFiscalYears = [
  {
    id: "1",
    name: "سال مالی ۱۴۰۳",
    startDate: "2024-03-21",
    endDate: "2025-03-20",
    monthsCount: 12,
    isActive: true,
  },
  {
    id: "2",
    name: "سال مالی ۱۴۰۲",
    startDate: "2023-03-21",
    endDate: "2024-03-20",
    monthsCount: 12,
    isActive: false,
  },
  {
    id: "3",
    name: "سال مالی ۱۴۰۱",
    startDate: "2022-03-21",
    endDate: "2023-03-20",
    monthsCount: 12,
    isActive: false,
  },
];

export default function FiscalYearCardExample() {
  const handleEdit = (id: string) => console.log('Edit fiscal year:', id);
  const handleDelete = (id: string) => console.log('Delete fiscal year:', id);
  const handleConfigureCalendar = (id: string) => console.log('Configure calendar:', id);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" dir="rtl">
      {mockFiscalYears.map((fiscalYear) => (
        <FiscalYearCard
          key={fiscalYear.id}
          fiscalYear={fiscalYear}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onConfigureCalendar={handleConfigureCalendar}
        />
      ))}
    </div>
  );
}