import axios from 'axios'

const API = 'http://localhost:5000'

export default function Navbar({ refresh }) {
  const token = localStorage.getItem('token')

  const showCart = async () => {
    const res = await axios.get(`${API}/carts`, {
      headers: { Authorization: token }
    })
    alert(JSON.stringify(res.data?.items || []))
  }

  const showOrders = async () => {
    const res = await axios.get(`${API}/orders`, {
      headers: { Authorization: token }
    })
    alert(JSON.stringify(res.data.map(o => o._id)))
  }

  const checkout = async () => {
    await axios.post(`${API}/orders`, {}, {
      headers: { Authorization: token }
    })
    alert('Order successful')
    refresh()
  }

  const logout = async () => {
    await axios.post(`${API}/users/logout`, {}, {
      headers: { Authorization: token }
    })
    localStorage.removeItem('token')
    window.location.reload()
  }

  return (
    <div>
      <button onClick={checkout}>Checkout</button>
      <button onClick={showCart}>Cart</button>
      <button onClick={showOrders}>Order History</button>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
