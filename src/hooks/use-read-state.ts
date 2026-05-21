import { useEffect, useState } from "react";

type ReadState = {
  isRead: (id: string) => boolean;
  markRead: (id: string) => void;
  clearRead: () => void;
};

export const useReadState = (storageKey: string): ReadState => {
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setReadIds(new Set(parsed.map((id) => String(id))));
      }
    } catch {
      // Ignore malformed storage state.
    }
  }, [storageKey]);

  const persist = (next: Set<string>) => {
    setReadIds(new Set(next));
    if (typeof window === "undefined") return;
    window.localStorage.setItem(storageKey, JSON.stringify(Array.from(next)));
  };

  const markRead = (id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(storageKey, JSON.stringify(Array.from(next)));
      }
      return next;
    });
  };

  const clearRead = () => {
    persist(new Set());
  };

  return {
    isRead: (id: string) => readIds.has(id),
    markRead,
    clearRead,
  };
};
