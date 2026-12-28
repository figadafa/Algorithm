import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = (userId: string) => `@push_token:${userId}`;

export interface PushTokenCache {
  token: string;
  cachedAt: string;
}

export async function savePushTokenCache(userId: string, token: string): Promise<void> {
  const payload: PushTokenCache = { token, cachedAt: new Date().toISOString() };
  await AsyncStorage.setItem(KEY(userId), JSON.stringify(payload));
}

export async function loadPushTokenCache(userId: string): Promise<PushTokenCache | null> {
  const raw = await AsyncStorage.getItem(KEY(userId));
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== "object" || parsed === null) return null;
    const record = parsed as Record<string, unknown>;
    if (typeof record.token !== "string" || typeof record.cachedAt !== "string") {
      return null;
    }
    return { token: record.token, cachedAt: record.cachedAt };
  } catch {
    return null;
  }
}
