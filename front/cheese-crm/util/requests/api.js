import { getSessionToken, removeSessionToken } from "@/util/auth-session";

const NETWORK_ERROR_MESSAGE = "Не удалось подключиться к серверу. Проверьте соединение и попробуйте ещё раз.";
const INVALID_CONFIG_MESSAGE = "Адрес сервера настроен неправильно. Обратитесь к администратору.";
const UNEXPECTED_RESPONSE_MESSAGE = "Сервер вернул неожиданные данные. Попробуйте обновить страницу.";

export function apiUrl(path) {
    const serverIP = process.env.NEXT_PUBLIC_SERVER_IP || process.env.SERVER_IP;
    if (!serverIP) throw new Error("SERVER_IP is not configured");

    const serverAddress = serverIP.includes("://") ? serverIP : `http://${serverIP}`;
    let url;

    try {
        url = new URL(serverAddress);
    } catch {
        throw new Error("SERVER_IP must be a valid host or HTTP(S) URL");
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
        throw new Error("SERVER_IP must use HTTP or HTTPS");
    }

    const authority = serverAddress.match(/^https?:\/\/([^/?#]+)/i)?.[1] ?? "";
    const hasExplicitPort = authority.startsWith("[")
        ? /^\[[^\]]+\]:\d+$/.test(authority)
        : /:\d+$/.test(authority);

    if (url.protocol === "http:" && !hasExplicitPort) {
        url.port = "8080";
    }

    const basePath = url.pathname.replace(/\/+$/, "");
    url.pathname = `${basePath}/api/${path.replace(/^\/+/, "")}`;
    url.search = "";
    url.hash = "";

    return url.toString();
}

export async function apiFetch(path, options = {}) {
    let url;

    try {
        url = apiUrl(path);
    } catch (error) {
        throw new Error(INVALID_CONFIG_MESSAGE, { cause: error });
    }

    const headers = new Headers(options.headers);
    if (path.replace(/^\/+/, "") !== "login" && !headers.has("Authorization")) {
        const token = getSessionToken();
        if (token) headers.set("Authorization", `Bearer ${token}`);
    }

    let response;
    try {
        response = await fetch(url, { ...options, headers });
    } catch (error) {
        throw new Error(NETWORK_ERROR_MESSAGE, { cause: error });
    }

    if (response.status === 401 && path.replace(/^\/+/, "") !== "login") {
        removeSessionToken();
    }

    return response;
}

export async function readApiJson(response, schema) {
    try {
        return schema.parse(await response.json());
    } catch (error) {
        throw new Error(UNEXPECTED_RESPONSE_MESSAGE, { cause: error });
    }
}

export async function readApiText(response, schema) {
    try {
        return schema.parse(await response.text());
    } catch (error) {
        throw new Error(UNEXPECTED_RESPONSE_MESSAGE, { cause: error });
    }
}

export function apiAuthHeaders(token) {
    if (token === undefined || token === null) return {};
    if (typeof token !== "string" || !token.trim()) {
        throw new Error("Требуется действующий токен авторизации.");
    }

    return { Authorization: `Bearer ${token.trim()}` };
}

export function apiErrorMessage(status) {
    if (status === 401) return "Сессия истекла или недействительна. Войдите в систему заново.";
    if (status === 403) return "У вас недостаточно прав для выполнения этого действия.";
    if (status === 404) {
        return "Запрошенная запись или маршрут не найдены (ошибка 404).";
    }
    return `Сервер временно недоступен (ошибка ${status}). Попробуйте ещё раз.`;
}
