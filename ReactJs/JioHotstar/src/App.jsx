import { useState } from 'react' 
import './App.css'
import HomePage from './Pages/HomePage'
import MainContent from './Components/MainContent'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <div className="container-fluid">
    <div className="row">
      <div className="col-sm-12">
       <HomePage/>
       <MainContent/>
       
      </div>
    </div>
   </div>
   </>
  )
}

export default App
