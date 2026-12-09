import { sessionTokenSchema } from "@/util/z-utils";

const SESSION_TOKEN_KEY = "cheese-crm-session-token";
const subscribers = new Set();
const serverSnapshot = { ready: false, token: null };
let sessionSnapshot = serverSnapshot;

function publishSession(token, ready = sessionSnapshot.ready) {
    sessionSnapshot = { ready, token };
    subscribers.forEach((subscriber) => subscriber());
}

function handleStorageChange(event) {
    if (event.key === SESSION_TOKEN_KEY || event.key === null) {
        publishSession(getSessionToken());
    }
}

export function getSessionToken() {
    if (typeof window === "undefined") return null;

    const storedToken = window.localStorage.getItem(SESSION_TOKEN_KEY);
    if (!storedToken) return null;

    const result = sessionTokenSchema.safeParse(storedToken);
    if (!result.success) return null;

    return result.data;
}

export function getSessionSnapshot() {
    return sessionSnapshot;
}

export function getServerSessionSnapshot() {
    return serverSnapshot;
}

export function subscribeSession(subscriber) {
    subscribers.add(subscriber);
    if (typeof window !== "undefined") {
        window.addEventListener("storage", handleStorageChange);
    }

    return () => {
        subscribers.delete(subscriber);
        if (typeof window !== "undefined" && subscribers.size === 0) {
            window.removeEventListener("storage", handleStorageChange);
        }
    };
}

export function hydrateSession() {
    publishSession(getSessionToken(), true);
}

export function saveSessionToken(token) {
    const validToken = sessionTokenSchema.parse(token);
    if (typeof window === "undefined") {
        throw new Error("Сессию можно сохранить только в браузере.");
    }

    window.localStorage.setItem(SESSION_TOKEN_KEY, validToken);
    publishSession(validToken);
    return validToken;
}

export function removeSessionToken() {
    if (typeof window !== "undefined") {
        window.localStorage.removeItem(SESSION_TOKEN_KEY);
    }
    publishSession(null);
}
