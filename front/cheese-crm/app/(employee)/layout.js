import { Menu } from '@/app/ui/Menu';
import '@/app/styles/dashboard.css';

export default function EmployeeLayout({ children }) {
  return (
    <div className="dashboard-wrapper">
      <Menu role="employee" />
      {children}
    </div>
  );
}
