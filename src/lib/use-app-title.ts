import { useEffect, useState } from 'react';
import { getAppTitle } from './data-access-app-info';

export const FALLBACK_APP_TITLE = 'PolyShopping';

export function useAppTitle(): string {
  const [title, setTitle] = useState(FALLBACK_APP_TITLE);

  useEffect(() => {
    let cancelled = false;
    getAppTitle()
      .then((fetched) => {
        if (!cancelled) setTitle(fetched);
      })
      .catch(() => {
        // Backend unavailable: keep the fallback title.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    document.title = title;
  }, [title]);

  return title;
}
