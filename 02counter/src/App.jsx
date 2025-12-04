import { useState } from 'react'

import './App.css'
// react is the library which takes control from you(UI library)
// state:which actually simply just is getting constantly monitored and any change in the state re renders the UI on the web page

function App() {
  const [counter,setCounter] = useState(15)
  // let counter = 15

  const addValue = () => {
    setCounter((prevCounter)=>prevCounter+1)
    setCounter((prevCounter)=>prevCounter+1)
    setCounter((prevCounter)=>prevCounter+1)
    setCounter((prevCounter)=>prevCounter+1)
    // counter = counter + 1
    // console.log(counter);
  }
  const removeValue = () =>{
    // counter = counter - 1
    setCounter(counter-1)
  }

  return (
    <>
      <h1>React course with hitesh {counter}</h1>
      <h2>Counter value : {counter} </h2>
      <button
      onClick={addValue}
      >Add value</button> {" "}
      <button
      onClick = {removeValue}>remove value</button>
      <p>footer: {counter} </p>
      
    </>
  )
}

export default App
// components are not the propritery of react itself.they used to exist in other programming languages like PHP