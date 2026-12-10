import {act, renderHook} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {useRef} from 'react';

import useInfiniteScroll from '../src/useInfiniteScroll';

function createContainer({clientHeight = 100, scrollHeight = 500, scrollTop = 0} = {}) {
  const element = document.createElement('div');
  Object.defineProperties(element, {
    clientHeight: {configurable: true, value: clientHeight},
    scrollHeight: {configurable: true, value: scrollHeight},
    scrollTop: {configurable: true, writable: true, value: scrollTop},
  });
  return element;
}

describe('useInfiniteScroll', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('starts idle and does not fetch while outside the trigger distance', async () => {
    const container = createContainer();
    const fetchItems = vi.fn(() => Promise.resolve());
    const {result} = renderHook(() => useInfiniteScroll(useRef(container), fetchItems, 10));

    expect(result.current[0]).toBe(false);
    await act(() => container.dispatchEvent(new Event('scroll')));
    expect(fetchItems).not.toHaveBeenCalled();
  });

  it('fetches when the scroll position reaches the configured trigger distance', async () => {
    const container = createContainer({scrollTop: 390});
    const fetchItems = vi.fn(() => Promise.resolve());
    const {result} = renderHook(() => useInfiniteScroll(useRef(container), fetchItems, 10));

    await act(async () => {
      container.dispatchEvent(new Event('scroll'));
      await Promise.resolve();
    });

    expect(fetchItems).toHaveBeenCalledTimes(1);
    expect(result.current[0]).toBe(false);
  });

  it('uses the default trigger distance of 100 pixels', async () => {
    const container = createContainer({scrollTop: 300});
    const fetchItems = vi.fn(() => Promise.resolve());
    renderHook(() => useInfiniteScroll(useRef(container), fetchItems));

    await act(async () => {
      container.dispatchEvent(new Event('scroll'));
      await Promise.resolve();
    });

    expect(fetchItems).toHaveBeenCalledTimes(1);
  });

  it('resets fetching after the request resolves so another scroll can fetch again', async () => {
    const container = createContainer({scrollTop: 390});
    let resolveRequest!: () => void;
    const fetchItems = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveRequest = resolve;
        }),
    );
    const {result} = renderHook(() => useInfiniteScroll(useRef(container), fetchItems, 10));

    await act(() => container.dispatchEvent(new Event('scroll')));
    expect(fetchItems).toHaveBeenCalledTimes(1);
    expect(result.current[0]).toBe(true);

    await act(async () => resolveRequest());
    expect(result.current[0]).toBe(false);

    await act(() => container.dispatchEvent(new Event('scroll')));
    expect(fetchItems).toHaveBeenCalledTimes(2);
  });

  it('does not start another fetch for repeated scroll events while a request is pending', async () => {
    const container = createContainer({scrollTop: 390});
    const fetchItems = vi.fn(() => new Promise<void>(() => {}));
    const {result} = renderHook(() => useInfiniteScroll(useRef(container), fetchItems, 10));

    await act(() => container.dispatchEvent(new Event('scroll')));
    expect(fetchItems).toHaveBeenCalledTimes(1);
    expect(result.current[0]).toBe(true);

    act(() => {
      container.dispatchEvent(new Event('scroll'));
      container.dispatchEvent(new Event('scroll'));
      container.dispatchEvent(new Event('scroll'));
    });
    await act(() => vi.advanceTimersByTime(300));

    expect(fetchItems).toHaveBeenCalledTimes(1);
    expect(result.current[0]).toBe(true);
  });

  it('processes a throttled trailing scroll event after the throttle interval', async () => {
    const container = createContainer({scrollTop: 0});
    const fetchItems = vi.fn(() => new Promise<void>(() => {}));
    renderHook(() => useInfiniteScroll(useRef(container), fetchItems, 10));

    await act(() => container.dispatchEvent(new Event('scroll')));
    expect(fetchItems).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(100);
      container.scrollTop = 390;
      container.dispatchEvent(new Event('scroll'));
    });
    expect(fetchItems).not.toHaveBeenCalled();

    await act(() => vi.advanceTimersByTime(200));
    expect(fetchItems).toHaveBeenCalledTimes(1);
  });

  it('removes its scroll listener on unmount', async () => {
    const container = createContainer({scrollTop: 390});
    const fetchItems = vi.fn(() => Promise.resolve());
    const removeListener = vi.spyOn(container, 'removeEventListener');
    const {unmount} = renderHook(() => useInfiniteScroll(useRef(container), fetchItems, 10));

    unmount();
    await act(() => container.dispatchEvent(new Event('scroll')));
    expect(removeListener).toHaveBeenCalledWith('scroll', expect.any(Function));
    expect(fetchItems).not.toHaveBeenCalled();
  });
});
