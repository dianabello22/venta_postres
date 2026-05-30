import { useEffect, useState } from 'react'
import LoginForm from './components/LoginForm.jsx'
import AdminPanel from './pages/AdminPanel.jsx'
import './styles/app.css'

const credentials = {
  username: 'admin',
  password: 'admin123',
}

function App() {
  const [orders, setOrders] = useState(() => {
    const saved = window.localStorage.getItem('ventas_orders')
    return saved ? JSON.parse(saved) : []
  })
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return window.localStorage.getItem('ventas_isLoggedIn') === 'true'
  })
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showAccountMenu, setShowAccountMenu] = useState(false)

  useEffect(() => {
    window.localStorage.setItem('ventas_orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    window.localStorage.setItem('ventas_isLoggedIn', isLoggedIn ? 'true' : 'false')
  }, [isLoggedIn])

  const handleAddOrder = (order) => {
    setOrders((current) => [order, ...current])
  }

  const handleClearOrders = () => setOrders([])

  const handleEditOrder = (updatedOrder) => {
    setOrders((current) => current.map((order) => (order.id === updatedOrder.id ? updatedOrder : order)))
  }

  const handleLogin = (event) => {
    event.preventDefault()
    if (username === credentials.username && password === credentials.password) {
      setIsLoggedIn(true)
      setError('')
      setUsername('')
      setPassword('')
      return
    }
    setError('Usuario o contraseña incorrectos')
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setShowAccountMenu(false)
  }

  const toggleAccountMenu = () => {
    setShowAccountMenu((current) => !current)
  }

  if (!isLoggedIn) {
    return (
      <LoginForm
        username={username}
        password={password}
        error={error}
        onUsernameChange={setUsername}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
      />
    )
  }

  return (
    <AdminPanel
      orders={orders}
      onAddOrder={handleAddOrder}
      onEditOrder={handleEditOrder}
      onClearOrders={handleClearOrders}
      showAccountMenu={showAccountMenu}
      toggleAccountMenu={toggleAccountMenu}
      handleLogout={handleLogout}
    />
  )
}

export default App
