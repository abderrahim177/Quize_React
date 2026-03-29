import logo from "../assets/logo_1.png";
import "../Style/Header.css";
import { useState } from 'react'
import Form from "./Form";
function Header() {
  const [ShowForm , setShowForm] = useState(false)
  return (
    <>
     {ShowForm && <Form closeForm={()=>setShowForm(false)} />}
    <div className='header'>
      <h1><img className="image" src={logo} alt="" /></h1>
      <ul>
        <li><a href="">Home</a></li>
        <li><a href="">About</a></li>
        <li><a href="">Contact</a></li>
       <button onClick={() => setShowForm(true)}>Sign Up</button>
      </ul>
    </div>
    </>
  )
}

export default Header