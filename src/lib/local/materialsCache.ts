import AsyncStorage from "@react-native-async-storage/async-storage";
import type { LearningMaterial } from "@/api/learningMaterials";

const CACHE_KEY = "@learning_materials_cache:v1";

export interface MaterialsCache {
  data: LearningMaterial[];
  cachedAt: string;
}

export async function saveMaterialsCache(data: LearningMaterial[]): Promise<void> {
  const payload: MaterialsCache = { data, cachedAt: new Date().toISOString() };
  await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(payload));
}

export async function loadMaterialsCache(): Promise<MaterialsCache | null> {
  const raw = await AsyncStorage.getItem(CACHE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== "object" || parsed === null) return null;
    const record = parsed as Record<string, unknown>;
    if (!Array.isArray(record.data) || typeof record.cachedAt !== "string") {
      return null;
    }
    return { data: record.data as LearningMaterial[], cachedAt: record.cachedAt };
  } catch {
    return null;
  }
}
