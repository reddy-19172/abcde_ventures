import axios from 'axios'
import { useEffect, useState } from 'react'
import Navbar from './Navbar'

const API = 'http://localhost:5000'

export default function ItemList() {
  const [items, setItems] = useState([])
  const token = localStorage.getItem('token')

  const loadItems = async () => {
    const res = await axios.get(`${API}/items`)
    setItems(res.data)
  }

  useEffect(() => {
    loadItems()
  }, [])

  const addToCart = async (itemId) => {
    await axios.post(
      `${API}/carts`,
      { itemId },
      { headers: { Authorization: token } }
    )
  }

  return (
    <div>
      <Navbar refresh={loadItems} />

      <h2>Items</h2>

      {items.map(item => (
        <div
          key={item._id}
          style={{ cursor: 'pointer', margin: '10px 0' }}
          onClick={() => addToCart(item._id)}
        >
          {item.name} - ₹{item.price}
        </div>
      ))}
    </div>
  )
}
