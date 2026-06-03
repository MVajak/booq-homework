import { useEffect, useMemo, useRef } from 'react';
import debounce from 'lodash.debounce';

/**
 * Returns a stable debounced version of `callback`.
 *
 * - Always invokes the latest `callback` (no stale closures) — the callback is read
 *   through a ref, so the debounced instance is only recreated when `wait` changes.
 * - Cancels any pending invocation on unmount.
 *
 * The returned function also exposes lodash's `.cancel()` / `.flush()`.
 */
export function useDebouncedCallback<Args extends unknown[]>(callback: (...args: Args) => void, wait: number) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debounced = useMemo(() => debounce((...args: Args) => callbackRef.current(...args), wait), [wait]);

  useEffect(() => () => debounced.cancel(), [debounced]);

  return debounced;
}
