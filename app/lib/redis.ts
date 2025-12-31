import { Redis } from "@upstash/redis";

let redis: Redis | null = null;

export const getRedis = () => {
  if (!redis) {
    redis = Redis.fromEnv();
  }
  return redis;
};

export const REDIS_KEYS = {
  TILES: "nowel:tiles",
} as const;
