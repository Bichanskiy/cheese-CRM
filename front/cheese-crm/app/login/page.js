'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/auth";
import { getHomeRouteForRole } from "@/util/auth-roles";
import "./login.css";

export default function LoginPage() {
    const {
        authenticate,
        currentUser,
        profileError,
        profileLoading,
        ready,
        retryProfile,
        signOut,
        token
    } = useAuth();
    const router = useRouter();
    const [loginValue, setLoginValue] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [signOutError, setSignOutError] = useState("");

    useEffect(() => {
        const homeRoute = currentUser ? getHomeRouteForRole(currentUser.role) : null;
        if (ready && token && homeRoute && !profileLoading) router.replace(homeRoute);
    }, [currentUser, profileLoading, ready, router, token]);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await authenticate({ login: loginValue, password });
        } catch (requestError) {
            const validationError = requestError?.issues?.[0]?.message;
            setError(validationError || (
                requestError instanceof Error
                    ? requestError.message
                    : "Не удалось выполнить вход."
            ));
        } finally {
            setSubmitting(false);
        }
    }

    async function handleSignOut() {
        setSignOutError("");
        try {
            await signOut();
        } catch (signOutRequestError) {
            setSignOutError(signOutRequestError instanceof Error
                ? signOutRequestError.message
                : "Не удалось выйти из системы.");
        }
    }

    if (!ready || (token && profileLoading)) {
        return <main className="auth-loading" aria-live="polite">Подготавливаем вход…</main>;
    }

    if (token && profileError) {
        return (
            <main className="auth-loading">
                <p role="alert">{profileError.message}</p>
                <button onClick={retryProfile} type="button">Повторить</button>
                <button onClick={handleSignOut} type="button">Выйти</button>
                {signOutError && <p role="alert">{signOutError}</p>}
            </main>
        );
    }

    if (token && currentUser && !getHomeRouteForRole(currentUser.role)) {
        return (
            <main className="auth-loading">
                <p role="alert">У этой учетной записи нет допустимой роли. Обратитесь к администратору.</p>
                <button onClick={handleSignOut} type="button">Выйти</button>
                {signOutError && <p role="alert">{signOutError}</p>}
            </main>
        );
    }

    if (token) {
        return <main className="auth-loading" aria-live="polite">Открываем систему…</main>;
    }

    return (
        <main className="login-page">
            <section className="login-card" aria-labelledby="login-title">
                <p className="login-card__eyebrow">Сыроварня</p>
                <h1 id="login-title">Вход в систему</h1>
                <p className="login-card__description">
                    Введите выданные администратором логин и пароль.
                </p>
                <p className="login-card__description">
                    Забыли пароль? Обратитесь к администратору для сброса.
                </p>
                <form className="login-form" onSubmit={handleSubmit}>
                    <label className="login-form__field">
                        Логин
                        <input
                            autoComplete="username"
                            autoFocus
                            maxLength={100}
                            name="login"
                            onChange={(event) => setLoginValue(event.target.value)}
                            required
                            value={loginValue}
                        />
                    </label>
                    <label className="login-form__field">
                        Пароль
                        <input
                            autoComplete="current-password"
                            name="password"
                            onChange={(event) => setPassword(event.target.value)}
                            required
                            type="password"
                            value={password}
                        />
                    </label>
                    {error && <p className="login-form__error" role="alert">{error}</p>}
                    <button className="login-form__submit" disabled={submitting} type="submit">
                        {submitting ? "Входим…" : "Войти"}
                    </button>
                </form>
            </section>
        </main>
    );
}
