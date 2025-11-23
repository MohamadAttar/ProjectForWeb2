import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function saveUserToLocal(user){
  const users = JSON.parse(localStorage.getItem('users') || '[]')
  users.push(user)
  localStorage.setItem('users', JSON.stringify(users))
}

export default function Auth(){
  const [form, setForm] = useState('login')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const nav = useNavigate()

  function handleRegister(e){
    e.preventDefault()
    saveUserToLocal({ firstName, lastName, email: regEmail, password: regPassword })
    alert('Registration successful! You can now login.')
    setForm('login')
  }

  function handleLogin(e){
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const found = users.find(u => u.email === loginEmail && u.password === loginPassword)
    if(found){
      localStorage.setItem('currentUser', JSON.stringify(found))
      nav('/home')
    } else {
      alert('Invalid credentials. Please register first or check your email and password.')
    }
  }

  return (
    <div className="login_form">
      <div className="left"><img src="/image/logshoes.png" alt="left" /></div>
      <div className="right">
        <div id="loginForm" className={`form-container ${form==='login'?'active':''}`}>
          <h1>Welcome To NIKE!</h1>
          <form onSubmit={handleLogin}>
            <p>Email</p>
            <div className="user">
              <i className="fa-solid fa-user"></i>
              <input type="email" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} placeholder="Email" className="username" required />
            </div>
            <p className="passworg_tag">Password</p>
            <div className="password">
              <i className="fa-solid fa-lock"></i>
              <input type="password" value={loginPassword} onChange={e=>setLoginPassword(e.target.value)} placeholder="Password" required />
            </div>
            <button type="submit">Login</button>
            <p className="register-link">Don't have an account? <a href="#" onClick={(e)=>{e.preventDefault(); setForm('register')}}>Register</a></p>
          </form>
        </div>

        <div id="registerForm" className={`form-container ${form==='register'?'active':''}`}>
          <h1>Create Your Account</h1>
          <form onSubmit={handleRegister}>
            <p>First Name</p>
            <div className="password">
              <i className="fa-solid fa-user"></i>
              <input type="text" value={firstName} onChange={e=>setFirstName(e.target.value)} placeholder="First Name" required />
            </div>
            <p>Last Name</p>
            <div className="password">
              <i className="fa-solid fa-user"></i>
              <input type="text" value={lastName} onChange={e=>setLastName(e.target.value)} placeholder="Last Name" required />
            </div>
            <p>Email</p>
            <div className="password">
              <i className="fa-solid fa-envelope"></i>
              <input type="email" value={regEmail} onChange={e=>setRegEmail(e.target.value)} placeholder="Email" required />
            </div>
            <p>Password</p>
            <div className="password">
              <i className="fa-solid fa-lock"></i>
              <input type="password" value={regPassword} onChange={e=>setRegPassword(e.target.value)} placeholder="Password" required />
            </div>
            <div style={{margin: '10px 0'}}>
              <input type="checkbox" id="remember" name="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>
            <button type="submit">Register</button>
            <p className="register-link">Already have an account? <a href="#" onClick={(e)=>{e.preventDefault(); setForm('login')}}>Login</a></p>
          </form>
        </div>
      </div>
    </div>
  )
}
