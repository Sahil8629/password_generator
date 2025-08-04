
import { useState ,useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
 import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numallow, setNumallow] = useState(false)
  const [char, setChar] = useState(false)
  const [password, setPassword] = useState("")

   const passwordRef = useRef(null)

  const passGen = useCallback(()=>{
    let pass =""
    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    
    if (numallow) str += "0123456789"
    if (char) str +=  "!@#$%^&*()?"

    for (let  i = 1 ; i<= length; i++) {
      let chrr = Math.floor(Math.random() * str.length + 1 ) 
      pass += str.charAt(chrr)
      
    }
    setPassword(pass)
      
  } , [length,numallow,char,setPassword])

  let copytoclipboard = useCallback(()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  },[password])

  useEffect(()=>{
    passGen()
  },[length,numallow,char,setPassword,passGen])

  return (
    <>
  <div className="container">
  <h1>Password Generator</h1>
  <div className="password-box">
    <input
      type="text"
      value={password}
      placeholder="Password"
      readOnly
      ref={passwordRef}
    />
    <button onClick={copytoclipboard}>Copy</button>
  </div>

  <div className="controls">
    <div className="control-group">
      <label htmlFor="length">Length: {length}</label>
      <input
        id="length"
        type="range"
        min={6}
        max={100}
        value={length}
        onChange={(e) => setLength(e.target.value)}
      />
    </div>

    <div className="control-group">
      <label>Numbers</label>
      <input
        type="checkbox"
        checked={numallow}
        onChange={() => setNumallow((prev) => !prev)}
      />
    </div>

    <div className="control-group">
      <label>Special Chars</label>
      <input
        type="checkbox"
        checked={char}
        onChange={() => setChar((prev) => !prev)}
      />
    </div>
  </div>
</div>


 
    </>
  )
}

export default App
