import { useEffect, useState } from "react";
import { useSettings } from "../store/useSettings";

export function useSettingsHydrated() {
  const [hydrated, setHydrated] = useState(useSettings.persist.hasHydrated());

  useEffect(() => {
    const unsubscribe = useSettings.persist.onFinishHydration(() =>
      setHydrated(true),
    );
    setHydrated(useSettings.persist.hasHydrated());
    return unsubscribe;
  }, []);

  return hydrated;
}
