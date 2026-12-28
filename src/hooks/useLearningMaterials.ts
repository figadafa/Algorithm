import {
  fetchLearningMaterials,
  LearningMaterial,
} from "@/api/learningMaterials";
import {
  loadMaterialsCache,
  saveMaterialsCache,
} from "@/lib/local/materialsCache";
import { useEffect, useState } from "react";

interface LearningMaterialsState {
  materials: LearningMaterial[];
  loading: boolean;
  error: string | null;
  notice: string | null;
  retry: () => void;
}

export function useLearningMaterials(): LearningMaterialsState {
  const [materials, setMaterials] = useState<LearningMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [requestNumber, setRequestNumber] = useState(0);

  useEffect(() => {
    let active = true;

    const loadMaterials = async () => {
      setLoading(true);
      setError(null);
      setNotice(null);

      // Cache-first: tampilkan data lokal dulu agar tetap berguna saat offline.
      let hasCache = false;
      try {
        const cached = await loadMaterialsCache();
        if (active && cached && cached.data.length > 0) {
          setMaterials(cached.data);
          hasCache = true;
          setNotice("Menampilkan data tersimpan. Memperbarui...");
        }
      } catch {
        // Cache rusak/tidak bisa dibaca: lanjut fetch jaringan.
      }

      try {
        const result = await fetchLearningMaterials();
        // halaman tepat saat fetch selesai, cache tetap terisi.
        try {
          await saveMaterialsCache(result);
        } catch (cacheError) {
          console.warn("[materialsCache] gagal simpan", cacheError);
        }
        if (!active) return;
        setMaterials(result);
        setError(null);
        setNotice(null);
      } catch (loadError) {
        if (!active) return;
        const message =
          loadError instanceof Error
            ? loadError.message
            : "Terjadi kesalahan saat memuat materi.";

        if (hasCache) {
          // Ada cache: jangan blokir daftar, cukup beri tahu user.
          setError(null);
          setNotice(`Menampilkan data tersimpan (offline). ${message}`);
        } else {
          setError(message);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadMaterials();

    return () => {
      active = false;
    };
  }, [requestNumber]);

  return {
    materials,
    loading,
    error,
    notice,
    retry: () => setRequestNumber((current) => current + 1),
  };
}
