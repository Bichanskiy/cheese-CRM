import { Menu } from '@/app/ui/Menu';
import { AuthGate } from '@/app/auth';
import { ROUTE_ROLES } from '@/util/auth-roles';
import '@/app/styles/dashboard.css';

export default function EmployeeLayout({ children }) {
  return (
    <AuthGate allowedRoles={ROUTE_ROLES.employee}>
      <div className="dashboard-wrapper">
        <Menu />
        {children}
      </div>
    </AuthGate>
  );
}
