import { useState } from 'react'
import './App.css'
import Greeting from './Components/Greeting'

function App() {
  const [count, setCount] = useState(0)
  //count-> Variable name and setCount-> function name to update the variable

  //List rendering in React ise kehte hai array ke andar jitne bhi objects hai unko hum ek ek karke render kar sakte hai
  const [user, setUser] = useState([
    { name: 'Vijay', mobile: '987-654-3210' },
    { name: 'Ajay', mobile: '456-789-1230' },
    { name: 'Sanjay', mobile: '321-654-9870' },
  ])
  return (
    <>
      <h1>Hello My First React App</h1>
      {/* // Rendering the Greeting component multiple times using map function*/}
      
      {
        user.map((v, i) => (
          <Greeting key={i} name={v.name} mobile={v.mobile} />
        ))
      }

      <h1>{count}</h1>
      <button onClick={(e) => setCount(count + 1)}>Count</button>
      {/* onClick is an event listener which listens to the click event and then calls the function setCount to update the count variable */}
    </>
  )
}

export default App
