'use client'

import Link from "next/link"
import "../styles/dashboard.css"
import { usePathname } from "next/navigation"

export function Menu() {
    const pathname = usePathname()

    const getLinkClass = (path) => {
        return pathname === path ? 'main-menu__link_active' : 'main-menu__link'
    }

    return(
        <nav className="main-menu">
            <Link className="main-menu__title" href="/">Сыроварня</Link>
            <Link className={getLinkClass("/view")} href="/view">Обзор</Link>
            <Link className={getLinkClass("/journal")} href="/journal">Журнал сырья</Link>
            <Link className={getLinkClass("/batch")} href="/batch">Партии сыра</Link>
            <Link className={getLinkClass("/tasks")} href="/tasks">Задачи аффинажа</Link>
            <Link className={getLinkClass("/racks")} href="/racks">Камеры и стеллажи</Link>
            <Link className={getLinkClass("/suppliers")} href="/suppliers">Поставщики</Link>
            <p className="main-menu__worker">Главный технолог<br/>[ФИО]</p>
        </nav>
    )
}