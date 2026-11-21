'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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

function MenuIcon({ name }) {
  const paths = {
    overview: <><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="5" rx="1" /><rect x="13" y="10" width="8" height="11" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /></>,
    journal: <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z" /><path d="M4 4.5v15A2.5 2.5 0 0 1 6.5 17H20" /><path d="M8 6h8M8 10h8" /></>,
    batches: <><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    tasks: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" /></>,
    racks: <><path d="M3 4h18M3 12h18M3 20h18" /><path d="M7 4v16M17 4v16" /></>,
    suppliers: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1z" /><path d="M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6v1.4" /></>,
    employee: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M8 9h8M8 13h5M8 17h3M7 2v4M17 2v4" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    cheese: <><path d="M3 10 18 4l3 5v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M3 10h18M8 15h.01M15 12h.01M17 17h.01" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };

  return (
    <svg aria-hidden="true" className="main-menu__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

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
        >
          <MenuIcon name="cheese" />
          <span className="main-menu__title-text">Сыроварня</span>
        </Link>
      </div>
      <div className="main-menu__sections" id="main-menu-links">
        {menuSections
          .filter((section) => section.role === role)
          .map(({ label: sectionLabel, items }) => (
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
