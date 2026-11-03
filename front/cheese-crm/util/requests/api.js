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
