import {useState, useEffect, useCallback} from 'react';
import type {RefObject, Dispatch, SetStateAction} from 'react';

import throttle from './throttle';

function useInfiniteScroll(
  containerRef: RefObject<HTMLElement | null>,
  fetchItems: () => Promise<any>,
  triggerFetchPos = 300,
): [boolean, Dispatch<SetStateAction<boolean>>] {
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.addEventListener('scroll', throttleOnScroll);
    }
    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener('scroll', throttleOnScroll);
      }
    };
  }, []);

  useEffect(() => {
    if (isFetching) {
      fetchItems().finally(() => setIsFetching(false));
    }
  }, [isFetching]);

  const throttleOnScroll = useCallback(
    throttle(() => {
      const el = containerRef.current;

      if (
        !isFetching &&
        el &&
        el.scrollTop + el.clientHeight + triggerFetchPos >= el.scrollHeight
      ) {
        setIsFetching(true);
      }
    }),
    [],
  );

  return [isFetching, setIsFetching];
}

export default useInfiniteScroll;
