import { EmployeeCard } from '../EmployeeCard';
import employeeAvatar1 from '@assets/generated_images/Persian_male_employee_avatar_4eeab3c6.png';
import employeeAvatar2 from '@assets/generated_images/Persian_female_employee_avatar_cd0f5fe6.png';
import managerAvatar from '@assets/generated_images/Persian_manager_avatar_8fc9c07d.png';

const mockEmployees = [
  {
    id: "1",
    personnelNo: "1001",
    firstName: "احمد",
    lastName: "محمدی",
    nationalId: "0123456789",
    phoneMobile: "09123456789",
    email: "ahmad.mohammadi@company.com",
    jobTitle: "مهندس نرم‌افزار",
    photoUrl: employeeAvatar1,
    active: true,
  },
  {
    id: "2", 
    personnelNo: "1002",
    firstName: "فاطمه",
    lastName: "کریمی",
    nationalId: "0987654321",
    phoneMobile: "09123456788",
    email: "fateme.karimi@company.com",
    jobTitle: "مدیر منابع انسانی",
    photoUrl: employeeAvatar2,
    active: true,
  },
  {
    id: "3",
    personnelNo: "1003", 
    firstName: "حسین",
    lastName: "رضایی",
    nationalId: "1234567890",
    phoneMobile: "09123456787",
    email: "hossein.rezaei@company.com",
    jobTitle: "مدیر عامل",
    photoUrl: managerAvatar,
    active: false,
  },
];

export default function EmployeeCardExample() {
  const handleEdit = (id: string) => console.log('Edit employee:', id);
  const handleView = (id: string) => console.log('View employee:', id);
  const handleDelete = (id: string) => console.log('Delete employee:', id);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" dir="rtl">
      {mockEmployees.map((employee) => (
        <EmployeeCard 
          key={employee.id}
          employee={employee}
          onEdit={handleEdit}
          onView={handleView}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}