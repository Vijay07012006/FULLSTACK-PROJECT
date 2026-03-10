import { useState } from 'react'
import './App.css'
import Com from './Com'

function App() {
  const [count, setCount] = useState(false)

  return (
    <>
      {count && <Com />}
      <br />

      <br />
      <button onClick={() => setCount(!count)}>Change</button>
    </>
  )
}

export default App

