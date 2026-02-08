import { useState } from 'react'
import Login from './components/Login'
import ItemList from './components/ItemList'

function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem('token')
  )

  return (
    <>
      {loggedIn ? (
        <ItemList onLogout={() => setLoggedIn(false)} />
      ) : (
        <Login onLogin={() => setLoggedIn(true)} />
      )}
    </>
  )
}

export default App
