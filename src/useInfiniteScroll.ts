import {useState, useEffect} from 'react';
import type {RefObject, Dispatch, SetStateAction} from 'react';

import {throttle} from './throttle';

function useInfiniteScroll(
  containerRef: RefObject<HTMLElement | null>,
  fetchItems: () => Promise<any>,
  triggerFetchPos = 100,
): [boolean, Dispatch<SetStateAction<boolean>>] {
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const throttleOnScroll = throttle(() => {
      const el = containerRef.current;

      if (
        !isFetching &&
        el &&
        el.scrollTop + el.clientHeight + triggerFetchPos >= el.scrollHeight
      ) {
        setIsFetching(true);
      }
    });

    el.addEventListener('scroll', throttleOnScroll);

    return () => {
      el.removeEventListener('scroll', throttleOnScroll);
      throttleOnScroll.cancel();
    };
  }, [containerRef, isFetching, triggerFetchPos]);

  useEffect(() => {
    if (isFetching) {
      void fetchItems().finally(() => setIsFetching(false));
    }
  }, [fetchItems, isFetching]);

  return [isFetching, setIsFetching];
}

export default useInfiniteScroll;
