import { PayrollDashboard } from '../PayrollDashboard';

const mockStats = {
  totalEmployees: 156,
  activeEmployees: 142,
  monthlyPayroll: 450000000, // 450 million IRR
  pendingPayrolls: 8,
  currentFiscalYear: "۱۴۰۳",
  workingDaysThisMonth: 22,
};

export default function PayrollDashboardExample() {
  return <PayrollDashboard stats={mockStats} />;
}