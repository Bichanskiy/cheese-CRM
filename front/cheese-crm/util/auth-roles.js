export const AUTH_ROLES = Object.freeze({
    ADMIN: "admin",
    EMPLOYEE: "employee"
});

export const ROUTE_ROLES = Object.freeze({
    manager: Object.freeze([AUTH_ROLES.ADMIN]),
    employee: Object.freeze([AUTH_ROLES.ADMIN, AUTH_ROLES.EMPLOYEE])
});

export function getHomeRouteForRole(role) {
    switch (role) {
        case AUTH_ROLES.ADMIN:
            return "/view";
        case AUTH_ROLES.EMPLOYEE:
            return "/employee";
        default:
            return null;
    }
}
