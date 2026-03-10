import { useState } from 'react'
import './App.css'
import FComponent from './FComponent'

function App() {
  const [count, setCount] = useState(false)

  return (
    <>
      {count && <FComponent />}
      <br />
      <button onClick={() => setCount(!count)}>Toggle</button>

    </>
  )
}

export default App
