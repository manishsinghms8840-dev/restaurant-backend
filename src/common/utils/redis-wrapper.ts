import redis from "../../config/redis";
export async function setJSON(key: string, value: any, ttlSeconds?: number) {
  const str = JSON.stringify(value);
  if (ttlSeconds) {
    await redis.set(key, str, "EX", ttlSeconds);
  } else {
    await redis.set(key, str);
  }
}
export async function getJSON<T>(key: string): Promise<T | null> {
  const data = await redis.get(key);
  if (!data) return null;
  try {
    return JSON.parse(data) as T;
  } catch {
    return null;
  }
}
