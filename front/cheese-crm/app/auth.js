'use client';

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { login, logout, fetchCurrentUser } from "@/util/requests/auth";
import {
    getServerSessionSnapshot,
    getSessionSnapshot,
    hydrateSession,
    removeSessionToken,
    saveSessionToken,
    subscribeSession
} from "@/util/auth-session";
import { getHomeRouteForRole } from "@/util/auth-roles";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const { ready, token } = useSyncExternalStore(
        subscribeSession,
        getSessionSnapshot,
        getServerSessionSnapshot
    );
    const [profile, setProfile] = useState({
        token: null,
        attempt: 0,
        user: null,
        loading: true,
        error: null
    });
    const [profileAttempt, setProfileAttempt] = useState(0);

    useEffect(() => {
        hydrateSession();
    }, []);

    useEffect(() => {
        if (!ready) return undefined;
        if (!token) return undefined;

        let active = true;

        fetchCurrentUser(token)
            .then((user) => {
                if (active) setProfile({ token, attempt: profileAttempt, user, loading: false, error: null });
            })
            .catch((error) => {
                if (active) {
                    setProfile({
                        token,
                        attempt: profileAttempt,
                        user: null,
                        loading: false,
                        error: error instanceof Error ? error : new Error("Не удалось проверить сессию.")
                    });
                }
            });

        return () => {
            active = false;
        };
    }, [ready, token, profileAttempt]);

    const authenticate = useCallback(async (credentials) => {
        const sessionToken = await login(credentials);
        saveSessionToken(sessionToken);
    }, []);

    const signOut = useCallback(async () => {
        try {
            if (token) await logout(token);
        } finally {
            removeSessionToken();
        }
    }, [token]);

    const retryProfile = useCallback(() => {
        setProfileAttempt((attempt) => attempt + 1);
    }, []);

    const currentProfile = profile.token === token && profile.attempt === profileAttempt ? profile : null;

    return (
        <AuthContext.Provider value={{
            authenticate,
            currentUser: currentProfile?.user ?? null,
            profileError: currentProfile?.error ?? null,
            profileLoading: !ready || Boolean(token && (!currentProfile || currentProfile.loading)),
            ready,
            retryProfile,
            signOut,
            token
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth должен использоваться внутри AuthProvider.");
    return context;
}

export function AuthGate({ allowedRoles = [], children }) {
    const {
        currentUser,
        profileError,
        profileLoading,
        ready,
        retryProfile,
        signOut,
        token
    } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [signOutError, setSignOutError] = useState("");
    const homeRoute = currentUser ? getHomeRouteForRole(currentUser.role) : null;
    const hasAccess = Boolean(currentUser && allowedRoles.includes(currentUser.role));

    async function handleSignOut() {
        setSignOutError("");
        try {
            await signOut();
        } catch (error) {
            setSignOutError(error instanceof Error ? error.message : "Не удалось выйти из системы.");
        }
    }

    useEffect(() => {
        if (ready && !token) router.replace("/login");
        if (!profileLoading && !profileError && currentUser && !hasAccess && homeRoute && pathname !== homeRoute) {
            router.replace(homeRoute);
        }
    }, [currentUser, hasAccess, homeRoute, pathname, profileError, profileLoading, ready, router, token]);

    if (!ready || !token || profileLoading) {
        return (
            <main className="auth-loading" aria-live="polite">
                Проверяем сессию…
            </main>
        );
    }

    if (profileError) {
        return (
            <main className="auth-loading">
                <p role="alert">{profileError.message}</p>
                <button onClick={retryProfile} type="button">Повторить</button>
                <button onClick={handleSignOut} type="button">Выйти</button>
                {signOutError && <p role="alert">{signOutError}</p>}
            </main>
        );
    }

    if (!currentUser || !homeRoute) {
        return (
            <main className="auth-loading">
                <p role="alert">У этой учетной записи нет допустимой роли. Обратитесь к администратору.</p>
                <button onClick={handleSignOut} type="button">Выйти</button>
                {signOutError && <p role="alert">{signOutError}</p>}
            </main>
        );
    }

    if (!hasAccess) {
        return (
            <main className="auth-loading" aria-live="polite">
                Перенаправляем…
            </main>
        );
    }

    return children;
}
