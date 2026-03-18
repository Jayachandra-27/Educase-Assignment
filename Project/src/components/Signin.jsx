import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react';

function Signin() {
  const navigate = useNavigate();
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  function handleLogin(){
    const actualemail=localStorage.getItem("email");
    const actualpassword=localStorage.getItem("password");
    if (email===actualemail && password===actualpassword){
        navigate('/account')
    }else{
        alert("Invalid credentials")
    }

  }
  return (
    <div className="container2">   
      
      <div className="card2">      
        <div className="form-box2">
          
          <h1>Signin to your PopX account</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

          <div className="input-group2">
            <label>Email Address</label>
            <input type="email" placeholder="Enter email address"
            onChange={(e)=>{setemail(e.target.value)}} />
          </div>

          <div className="input-group2">
            <label>Password</label>
            <input type="password" placeholder="Enter password"
            onChange={(e)=>{setpassword(e.target.value)}} />
          </div>

          <button className="login-btn" onClick={()=>{
            handleLogin()
          }}>
            Login
          </button>

        </div>
      </div>

    </div>
  )
}

export default Signin