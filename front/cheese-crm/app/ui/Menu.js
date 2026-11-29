'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuIcon } from './MenuIcon';
import '../styles/dashboard.css';

const menuSections = [
  {
    role: 'manager',
    label: 'Панель управления',
    items: [
      { href: '/view', label: 'Обзор', icon: 'overview' },
      { href: '/journal', label: 'Журнал сырья', icon: 'journal' },
      { href: '/batch', label: 'Партии сыра', icon: 'batches' },
      { href: '/tasks', label: 'Задачи аффинажа', icon: 'tasks' },
      { href: '/racks', label: 'Камеры и стеллажи', icon: 'racks' },
      { href: '/suppliers', label: 'Поставщики', icon: 'suppliers' },
    ],
  },
  {
    role: 'employee',
    label: 'Для сотрудников',
    items: [
      { href: '/employee', label: 'Сменный чек-лист', icon: 'employee' },
    ],
  },
];

export function Menu({ role = 'manager' }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  return (
    <nav
      aria-label="Основная навигация"
      className={`main-menu${expanded ? ' main-menu--expanded' : ''}`}
    >
      <div className="main-menu__header">
        <button
          aria-controls="main-menu-links"
          aria-expanded={expanded}
          aria-label={expanded ? 'Свернуть меню' : 'Развернуть меню'}
          className="main-menu__toggle"
          onClick={() => setExpanded(!expanded)}
          type="button"
        >
          <MenuIcon name={expanded ? 'close' : 'menu'} />
        </button>
        <Link
          aria-label="Сыроварня"
          className="main-menu__title"
          href="/"
          onClick={() => setExpanded(false)}
        >
          <MenuIcon name="cheese" />
          <span className="main-menu__title-text">Сыроварня</span>
        </Link>
      </div>
      <div className="main-menu__sections" id="main-menu-links">
        {menuSections.map(({ label: sectionLabel, items }) => (
          <section aria-label={sectionLabel} className="main-menu__section" key={sectionLabel}>
            <p className="main-menu__section-label">{sectionLabel}</p>
            <div className="main-menu__links">
              {items.map(({ href, label, icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    aria-current={active ? 'page' : undefined}
                    aria-label={label}
                    className={`main-menu__link${active ? ' main-menu__link_active' : ''}`}
                    href={href}
                    key={href}
                    onClick={() => setExpanded(false)}
                    title={label}
                  >
                    <MenuIcon name={icon} />
                    <span className="main-menu__link-text">{label}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <p className="main-menu__worker">
        <span className="main-menu__worker-icon" aria-hidden="true">
          {role === 'employee' ? 'С' : 'Т'}
        </span>
        <span className="main-menu__worker-text">
          {role === 'employee' ? 'Сотрудник' : 'Главный технолог'}<br />[ФИО]
        </span>
      </p>
    </nav>
  );
}
