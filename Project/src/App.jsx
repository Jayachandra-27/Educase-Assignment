import React from 'react'
import Welcome from './components/Welcome'
import Signin from './components/Signin'
import CreateAccount from './components/CreateAccount'
import AccountSettings from './components/AccountSettings' 
import { BrowserRouter, Routes, Route } from "react-router-dom"; 
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Signin />} />
        <Route path="/signup" element={<CreateAccount />} />
        <Route path="/account" element={<AccountSettings />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App