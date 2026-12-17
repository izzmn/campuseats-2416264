import { useState } from 'react'

function Counter({ max = 5 }) {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        disabled={count >= max}
      >
        +1
      </button>
    </div>
  )
}

export default Counter