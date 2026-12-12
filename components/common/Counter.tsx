'use client';

import { useState } from 'react';

export default function Counter() {

  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  return (
    <div>
      <h2>React Learning Counter</h2>

      <p>Count: {count}</p>

      <button onClick={increment}>
        Increment
      </button>
    </div>
  );
}
