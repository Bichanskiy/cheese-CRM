import { Menu } from "@/app/ui/Menu"
import { AuthGate } from "@/app/auth"
import { ROUTE_ROLES } from "@/util/auth-roles"
import "../styles/dashboard.css"

export default function DashboardLayout({children}) {
    return(
        <AuthGate allowedRoles={ROUTE_ROLES.manager}>
            <div className="dashboard-wrapper">
                <Menu />
                {children}
            </div>
        </AuthGate>
    )
}