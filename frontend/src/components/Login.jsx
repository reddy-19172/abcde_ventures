import axios from 'axios'
import { useState } from 'react'

const API = 'http://localhost:5000'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${API}/users/login`, {
        username,
        password
      })

      localStorage.setItem('token', res.data.token)
      onLogin()
    } catch (err) {
      if (err.response?.status === 403) {
        alert('You cannot login on another device.')
      } else {
        alert('Invalid username/password')
      }
    }
  }

  return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={e => setUsername(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />
      <br />

      <button onClick={handleLogin}>Login</button>
    </div>
  )
}
