import { WorktimeCard } from '../WorktimeCard';

const mockWorktimes = [
  {
    id: "1",
    employeeName: "احمد محمدی",
    personnelNo: "1001",
    monthYear: "آذر ۱۴۰۳",
    workingDays: 22,
    workingMinutesTotal: 10560, // 176 hours
    overtimeMinutes: 480, // 8 hours
    underworkMinutes: 0,
    leaveMinutesUsed: 480, // 8 hours
    status: "approved" as const,
  },
  {
    id: "2",
    employeeName: "فاطمه کریمی",
    personnelNo: "1002", 
    monthYear: "آذر ۱۴۰۳",
    workingDays: 20,
    workingMinutesTotal: 9600, // 160 hours
    overtimeMinutes: 0,
    underworkMinutes: 960, // 16 hours
    leaveMinutesUsed: 960, // 16 hours
    status: "pending" as const,
  },
  {
    id: "3",
    employeeName: "حسین رضایی",
    personnelNo: "1003",
    monthYear: "آذر ۱۴۰۳", 
    workingDays: 23,
    workingMinutesTotal: 11040, // 184 hours
    overtimeMinutes: 720, // 12 hours
    underworkMinutes: 0,
    leaveMinutesUsed: 240, // 4 hours
    status: "rejected" as const,
  },
];

export default function WorktimeCardExample() {
  const handleEdit = (id: string) => console.log('Edit worktime:', id);
  const handleView = (id: string) => console.log('View worktime:', id);
  const handleDelete = (id: string) => console.log('Delete worktime:', id);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" dir="rtl">
      {mockWorktimes.map((worktime) => (
        <WorktimeCard
          key={worktime.id}
          worktime={worktime}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}