import { useState } from 'react'
import buttonclick from './click.jsx'

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   const[message,setmessage]=useState("click a button")
      const hievent=() => {setmessage("hi button clicked")}
      const byeevent=() =>{setmessage("bye button clicked")}

  return (
    <>
    <div>
       <h1>button click events</h1>
       <h3>{message}</h3>
       <button onClick={hievent}>sayHi</button>
       <button onClick={byeevent}>bye</button>
    </div>
  
      
    </>
  )
}

export default App
