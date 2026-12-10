import {useState, useRef} from 'react';

import useInfiniteScroll from '../../../src/useInfiniteScroll';

import './scrollExample.css';
import {LoadingSpinner} from '../LoadingSpinner/LoadingSpinner';

function createItems(length = 10, count?: number): string[] {
  return Array.from({length}, (_, i) => `Item #${count ? i + count : i}`);
}

export function ScrollExample() {
  const [items, setItems] = useState<string[]>(() => createItems(10, 1));
  const containerRef = useRef<HTMLUListElement>(null);

  // Third argument is the trigger fetch position - distance from the bottom of the container to trigger the fetch. In this example, we will trigger the fetch when the user is 100px from the bottom of the scrollable container. This is around 3 items from the bottom of the list.
  const [isLoadingMore] = useInfiniteScroll(containerRef, getItems, 100);
  // Flag when there are no more items to load. In this example, we will stop loading after 40 items.
  const noMoreItems = items.length > 40;

  function loadMoreItems() {
    setItems((items) => [...items, ...createItems(10, items.length + 1)]);
  }
  //Loading items stub function, the hook just needs a promise to know when the loading is done, so we will just resolve it after 2 seconds.
  function getItems(): Promise<void> {
    return !noMoreItems
      ? new Promise((res) => {
          setTimeout(() => res(loadMoreItems()), 2000);
        })
      : Promise.resolve();
  }

  return (
    <main className="page-container">
      <h1>Infinite scroll example:</h1>
      <ul className="scroll-container" ref={containerRef}>
        {items.map((item, i) => (
          <li className="item" key={i}>
            {item}
          </li>
        ))}
        {isLoadingMore && !noMoreItems && (
          <li className="spinner-container">
            <LoadingSpinner />
          </li>
        )}
      </ul>
    </main>
  );
}
