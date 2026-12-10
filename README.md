[![npm version](https://img.shields.io/npm/v/rc-infinite-scroll-hook.svg)](https://www.npmjs.com/package/rc-infinite-scroll-hook)
[![npm downloads](https://img.shields.io/npm/dt/rc-infinite-scroll-hook.svg)](https://www.npmjs.com/package/rc-infinite-scroll-hook)
[![bundle size](https://img.shields.io/bundlephobia/minzip/rc-infinite-scroll-hook.svg)](https://bundlephobia.com/package/rc-infinite-scroll-hook)
[![license](https://img.shields.io/npm/l/rc-infinite-scroll-hook.svg)](./LICENSE)
[![coverage](https://img.shields.io/coverallsCoverage/github/alllx/rc-infinite-scroll-hook?branch=master)](https://coveralls.io/github/alllx/rc-infinite-scroll-hook?branch=master)

# rc-infinite-scroll-hook

A lightweight React hook that loads more items when a scroll container reaches the end.

## Features

- Detects when a scroll container is near its bottom
- Prevents duplicate requests while items are loading
- Resets automatically when the loader promise settles
- Includes TypeScript definitions
- Supports React 16.8 and later

## Live demo

See the [interactive example](https://alllx.github.io/rc-infinite-scroll-hook).

## Installation

```bash
npm install rc-infinite-scroll-hook
```

```bash
pnpm add rc-infinite-scroll-hook
```

```bash
yarn add rc-infinite-scroll-hook
```

## Usage

```tsx
import {useRef, useState} from 'react';
import useInfiniteScroll from 'rc-infinite-scroll-hook';

export function ItemsList() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<string[]>([]);

  async function fetchItems() {
    const response = await fetch('/api/items');
    const nextItems = await response.json();
    setItems((currentItems) => [...currentItems, ...nextItems]);
  }

  const isFetching = useInfiniteScroll(containerRef, fetchItems, 100);

  return (
    <div ref={containerRef} style={{height: 400, overflowY: 'auto'}}>
      {items.map((item) => (
        <div key={item}>{item}</div>
      ))}
      {isFetching && <div>Loading more...</div>}
    </div>
  );
}
```

Attach `containerRef` to the element that scrolls. The hook calls `fetchItems` when that element approaches the bottom.

## API

```ts
useInfiniteScroll(
  containerRef,
  fetchItems,
  fetchThreshold?,
): isFetching
```

### Parameters

| Parameter        | Type                             | Default  | Description                                                 |
| ---------------- | -------------------------------- | -------- | ----------------------------------------------------------- |
| `containerRef`   | `RefObject<HTMLElement \| null>` | Required | Ref for the scrollable element.                             |
| `fetchItems`     | `() => Promise<any>`             | Required | Async function that loads and appends more items.           |
| `fetchThreshold` | `number`                         | `100`    | Distance in pixels from the bottom at which loading starts. |

### Return value

| Value        | Type      | Description                               |
| ------------ | --------- | ----------------------------------------- |
| `isFetching` | `boolean` | Whether a fetch is currently in progress. |

The hook sets `isFetching` to `true` immediately before calling `fetchItems`, then resets it to `false` when the returned promise resolves or rejects.

## Local development

```bash
git clone https://github.com/alllx/rc-infinite-scroll-hook.git
cd rc-infinite-scroll-hook
npm install
npm run dev
```

Open <http://localhost:5173/>.

Other useful commands:

| Command                 | Description               |
| ----------------------- | ------------------------- |
| `npm test`              | Run tests in watch mode.  |
| `npm run test:run`      | Run the test suite once.  |
| `npm run test:coverage` | Generate coverage output. |
| `npm run lint`          | Lint the source code.     |
| `npm run build`         | Build the package.        |
| `npm run preview`       | Preview the demo.         |

## Contributing

Contributions are welcome. Please open an issue to discuss a change before submitting a pull request.

## License

[MIT](./LICENSE) © Alexander Yamkov
