import { DashboardHeader } from '../DashboardHeader';

const mockUser = {
  firstName: "علی",
  lastName: "احمدی",
  email: "ali.ahmadi@company.com",
  profileImageUrl: "/api/placeholder/user-avatar"
};

export default function DashboardHeaderExample() {
  return <DashboardHeader user={mockUser} />;
}