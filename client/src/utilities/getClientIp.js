import { headers } from "next/headers";

export async function getClientIp() {
    const requestHeaders = await headers();

    const realIp = requestHeaders.get("x-real-ip")?.trim();
    const forwardedFor = requestHeaders.get("x-forwarded-for");
    const forwardedIp = forwardedFor?.split(",")[0]?.trim();

    return realIp || forwardedIp || null;
}