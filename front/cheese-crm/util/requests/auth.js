import { createUserRequestSchema, loginRequestSchema } from "@/util/schemas/request-schemas";
import {
    currentUserResponseSchema,
    sessionTokenResponseSchema,
    usersResponseSchema
} from "@/util/schemas/response-schemas";
import {
    apiAuthHeaders,
    apiErrorMessage,
    apiFetch,
    readApiJson,
    readApiText
} from "@/util/requests/api";
import { sessionTokenSchema } from "@/util/z-utils";

function authHeaders(token) {
    return apiAuthHeaders(sessionTokenSchema.parse(token));
}

export async function login(input) {
    const body = loginRequestSchema.parse(input);
    const res = await apiFetch("login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });

    if (!res.ok) {
        const message = res.status === 401
            ? "Неверный логин или пароль."
            : apiErrorMessage(res.status);
        throw new Error(message);
    }
    return readApiText(res, sessionTokenResponseSchema);
}

export async function fetchCurrentUser(token) {
    const res = await apiFetch("auth/me", {
        headers: authHeaders(token)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, currentUserResponseSchema);
}

export async function logout(token) {
    const res = await apiFetch("logout", {
        method: "POST",
        headers: authHeaders(token)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function fetchUsers(token) {
    const res = await apiFetch("admin-panel/users", {
        headers: authHeaders(token)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, usersResponseSchema);
}

export async function addUser(token, input) {
    const body = createUserRequestSchema.parse(input);
    const res = await apiFetch("admin-panel/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...authHeaders(token)
        },
        body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
