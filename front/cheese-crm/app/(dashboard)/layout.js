import { Menu } from "../ui/menu";
import "../styles/dashboard.css"

export default function DashboardLayout({children}) {
    return(
        <div className="dashboard-wrapper">
            <Menu></Menu>
            {children}
        </div>
    )
}