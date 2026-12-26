import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

export const contactFormLimiter = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(2, "5 m")
})