import { Menu } from "@/app/ui/Menu"
import "../styles/dashboard.css"

export default function DashboardLayout({children}) {
    return(
        <div className="dashboard-wrapper">
            <Menu role="manager"></Menu>
            {children}
        </div>
    )
}