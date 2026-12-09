'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/app/auth';
import { PageHeader } from '@/app/ui/PageHeader';
import { addUser, fetchUsers } from '@/util/requests/auth';
import { AUTH_ROLES } from '@/util/auth-roles';
import '@/app/styles/dashboard-common.css';

const roleLabels = {
  [AUTH_ROLES.ADMIN]: 'Администратор',
  [AUTH_ROLES.EMPLOYEE]: 'Сотрудник',
};

export default function EmployeesPage() {
  const { token } = useAuth();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [usersLoadAttempt, setUsersLoadAttempt] = useState(0);
  const [usersState, setUsersState] = useState({
    token: null,
    attempt: 0,
    users: [],
    loading: true,
    error: '',
  });

  useEffect(() => {
    if (!token) return undefined;

    let active = true;
    fetchUsers(token)
      .then((users) => {
        if (active) {
          setUsersState({ token, attempt: usersLoadAttempt, users, loading: false, error: '' });
        }
      })
      .catch((requestError) => {
        if (active) {
          setUsersState({
            token,
            attempt: usersLoadAttempt,
            users: [],
            loading: false,
            error: requestError instanceof Error
              ? requestError.message
              : 'Не удалось загрузить пользователей.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [token, usersLoadAttempt]);

  const currentUsersState = usersState.token === token && usersState.attempt === usersLoadAttempt
    ? usersState
    : null;
  const users = currentUsersState?.users ?? [];
  const usersLoading = Boolean(token && (!currentUsersState || currentUsersState.loading));
  const usersError = currentUsersState?.error ?? '';

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setNotice('');

    const employeeLogin = login.trim();

    try {
      await addUser(token, {
        login: employeeLogin,
        password,
        role: AUTH_ROLES.EMPLOYEE,
      });
      setLogin('');
      setPassword('');
      setNotice(`Сотрудник «${employeeLogin}» добавлен.`);
      setUsersLoadAttempt((attempt) => attempt + 1);
    } catch (requestError) {
      setError(requestError instanceof Error
        ? requestError.message
        : 'Не удалось добавить сотрудника.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="dashboard-page">
      <PageHeader eyebrow="Администрирование" title="Сотрудники" />
      <section aria-labelledby="employee-create-title" className="dashboard-page__card dashboard-page__panel">
        <h2 className="dashboard-page__card-title" id="employee-create-title">Добавить сотрудника</h2>
        <p className="dashboard-page__state">
          Создайте учётную запись для входа в систему. Сотруднику будет назначен доступ только к сменному чек-листу.
        </p>
        {error && <p className="dashboard-page__message dashboard-page__message--error" role="alert">{error}</p>}
        {notice && <p className="dashboard-page__message dashboard-page__message--success" role="status">{notice}</p>}
        <form className="dashboard-page__filters" onSubmit={handleSubmit}>
          <label className="dashboard-page__filter">
            Логин
            <input
              autoComplete="username"
              className="dashboard-page__control"
              maxLength={100}
              onChange={(event) => setLogin(event.target.value)}
              required
              value={login}
            />
          </label>
          <label className="dashboard-page__filter">
            Пароль
            <input
              autoComplete="new-password"
              className="dashboard-page__control"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>
          <button
            className="dashboard-page__button dashboard-page__button--primary"
            disabled={submitting || !login.trim() || !password}
            type="submit"
          >
            {submitting ? 'Добавляем…' : 'Добавить сотрудника'}
          </button>
        </form>
      </section>
      <section aria-labelledby="registered-users-title" className="dashboard-page__card dashboard-page__panel">
        <header className="dashboard-page__header">
          <h2 className="dashboard-page__card-title" id="registered-users-title">
            Зарегистрированные пользователи
          </h2>
          <button
            className="dashboard-page__button dashboard-page__button--ghost"
            disabled={usersLoading}
            onClick={() => setUsersLoadAttempt((attempt) => attempt + 1)}
            type="button"
          >
            Обновить список
          </button>
        </header>
        {usersError && (
          <p className="dashboard-page__message dashboard-page__message--error" role="alert">
            {usersError}
          </p>
        )}
        {usersLoading ? (
          <p className="dashboard-page__state" aria-live="polite">Загружаем пользователей…</p>
        ) : usersError ? null : users.length ? (
          <div className="dashboard-page__table-scroll">
            <table className="dashboard-page__table">
              <thead>
                <tr>
                  <th scope="col">Логин</th>
                  <th scope="col">Роль</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.login}</td>
                    <td>
                      <span className="dashboard-page__status">
                        {roleLabels[user.role] ?? user.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="dashboard-page__state">Пользователей пока нет.</p>
        )}
      </section>
    </main>
  );
}
