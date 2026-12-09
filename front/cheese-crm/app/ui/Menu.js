'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/app/auth';
import { AUTH_ROLES, getHomeRouteForRole } from '@/util/auth-roles';
import { MenuIcon } from './MenuIcon';
import '../styles/dashboard.css';

const menuSections = [
  {
    roles: [AUTH_ROLES.ADMIN],
    label: 'Панель управления',
    items: [
      { href: '/view', label: 'Обзор', icon: 'overview' },
      { href: '/journal', label: 'Журнал сырья', icon: 'journal' },
      { href: '/batch', label: 'Партии сыра', icon: 'batches' },
      { href: '/tasks', label: 'Задачи аффинажа', icon: 'tasks' },
      { href: '/cheese-types', label: 'Виды сыра', icon: 'cheese' },
      { href: '/racks', label: 'Камеры и стеллажи', icon: 'racks' },
      { href: '/suppliers', label: 'Поставщики', icon: 'suppliers' },
      { href: '/employees', label: 'Сотрудники', icon: 'employee' },
    ],
  },
  {
    roles: [AUTH_ROLES.ADMIN, AUTH_ROLES.EMPLOYEE],
    label: 'Для сотрудников',
    items: [
      { href: '/employee', label: 'Сменный чек-лист', icon: 'employee' },
    ],
  },
];

const roleLabels = {
  [AUTH_ROLES.ADMIN]: 'Администратор',
  [AUTH_ROLES.EMPLOYEE]: 'Сотрудник',
};

export function Menu() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, signOut } = useAuth();
  const homeRoute = getHomeRouteForRole(currentUser?.role) ?? '/login';
  const [expanded, setExpanded] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);
  const visibleSections = menuSections.filter(({ roles }) => roles.includes(currentUser?.role));

  async function handleSignOut() {
    setLoggingOut(true);
    setLogoutError('');
    try {
      await signOut();
      router.replace('/login');
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Не удалось выйти из системы.');
      setExpanded(true);
    } finally {
      setLoggingOut(false);
    }
  }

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
          href={homeRoute}
          onClick={() => setExpanded(false)}
        >
          <MenuIcon name="cheese" />
          <span className="main-menu__title-text">Сыроварня</span>
        </Link>
      </div>
      <div className="main-menu__sections" id="main-menu-links">
        {visibleSections.map(({ label: sectionLabel, items }) => (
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
          ✓
        </span>
        <span className="main-menu__worker-text">
          {roleLabels[currentUser?.role] ?? currentUser?.role}
        </span>
      </p>
      <button
        aria-label="Выйти из системы"
        className="main-menu__logout"
        disabled={loggingOut}
        onClick={handleSignOut}
        title="Выйти из системы"
        type="button"
      >
        <span aria-hidden="true">↪</span>
        <span className="main-menu__logout-text">{loggingOut ? 'Выходим…' : 'Выйти'}</span>
      </button>
      {logoutError && <p className="main-menu__logout-error" role="alert">{logoutError}</p>}
    </nav>
  );
}
