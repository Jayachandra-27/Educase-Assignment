import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function CreateAccount() {
    const navigate = useNavigate();
    const [name, setname] = useState('')
    const [number, setnumber] = useState('')
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    const [company, setcompany] = useState('')

    function setValues(){
        localStorage.setItem("name", name);
        localStorage.setItem("number", number);
        localStorage.setItem("email", email);
        localStorage.setItem("password", password);
        localStorage.setItem("company", company);
        navigate("/login")

    }

  return (
    <div className="container3">
      <div className="card3">

        <h1>Create your PopX account</h1>

        <div className="input-group3">
          <label>Full Name*</label>
          <input type="text" placeholder="Marry Doe" 
          onChange={(e)=>{setname(e.target.value)}} />
        </div>

        <div className="input-group3">
          <label>Phone number*</label>
          <input type="text" placeholder="Marry Doe"
          onChange={(e)=>{setnumber(e.target.value)}} />
        </div>

        <div className="input-group3">
          <label>Email address*</label>
          <input type="email" placeholder="Marry Doe"
          onChange={(e)=>{setemail(e.target.value)}} />
        </div>

        <div className="input-group3">
          <label>Password*</label>
          <input type="password" placeholder="Marry Doe"
          onChange={(e)=>{setpassword(e.target.value)}} />
        </div>

        <div className="input-group3">
          <label>Company name</label>
          <input type="text" placeholder="Marry Doe"
          onChange={(e)=>{setcompany(e.target.value)}} />
        </div>

        <div className="radio-group">
          <p>Are you an Agency?*</p>

          <label className="radio">
            <input
              type="radio"
              name="agency"
            
            />
            Yes
          </label>

          <label className="radio">
            <input
              type="radio"
              name="agency"
        
            />
            No
          </label>
        </div>

        <button className="signup-btn" onClick={()=>{
            setValues()
        }}>Create Account</button>

      </div>
    </div>
  )
}

export default CreateAccount