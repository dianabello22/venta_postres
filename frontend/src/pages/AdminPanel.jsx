import { useEffect, useState } from 'react'
import SalesPanel from '../components/SalesPanel.jsx'
import { productList } from '../data/products.js'

export default function AdminPanel({
  orders,
  onAddOrder,
  onEditOrder,
  onClearOrders,
  showAccountMenu,
  toggleAccountMenu,
  handleLogout,
}) {
  const [flavors, setFlavors] = useState(() => {
    const saved = window.localStorage.getItem('ventas_flavors')
    return saved ? JSON.parse(saved) : productList
  })
  const [showAddFlavor, setShowAddFlavor] = useState(false)
  const [newFlavorName, setNewFlavorName] = useState('')

  const deleteFlavor = (id) => {
    setFlavors((current) => current.filter((flavor) => flavor.id !== id))
  }

  useEffect(() => {
    window.localStorage.setItem('ventas_flavors', JSON.stringify(flavors))
  }, [flavors])

  return (
    <main className="app-shell">
      <header className="hero-section admin-header">
        <div>
          <p className="eyebrow">Panel administrador</p>
          <h1>Gestión de ventas</h1>
        </div>

        <div className="account-menu-wrapper">
          <button
            type="button"
            className="profile-button"
            aria-label="Abrir menú de cuenta"
            onClick={toggleAccountMenu}
          >
            <span className="profile-icon">👤</span>
          </button>
          {showAccountMenu && (
            <div className="logout-dropdown">
              <button type="button" className="logout-menu-item" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </header>

      <section className="content-grid admin-layout">
        <div className="main-content">
          <SalesPanel orders={orders} flavors={flavors} onAddOrder={onAddOrder} onEditOrder={onEditOrder} onClearOrders={onClearOrders} />
        </div>

        <aside className="sidebar-card">
          <div className="sidebar-title">
            <h2>Sabores disponibles</h2>
            <button
              type="button"
              className="icon-button"
              aria-label="Agregar nuevo sabor"
              onClick={() => {
                setShowAddFlavor((current) => !current)
                setNewFlavorName('')
              }}
            >
              +
            </button>
          </div>

          {showAddFlavor && (
            <div className="form-overlay" onClick={() => setShowAddFlavor(false)}>
              <div className="order-modal" onClick={(event) => event.stopPropagation()}>
                <button type="button" className="close-modal" onClick={() => setShowAddFlavor(false)}>
                  ×
                </button>
                <h3>Agregar nuevo sabor</h3>
                <form
                  className="order-form"
                  onSubmit={(event) => {
                    event.preventDefault()
                    if (!newFlavorName.trim()) return
                    setFlavors((current) => [
                      ...current,
                      { id: Date.now(), name: newFlavorName.trim() },
                    ])
                    setNewFlavorName('')
                    setShowAddFlavor(false)
                  }}
                >
                  <label>
                    Nombre del nuevo sabor
                    <input
                      value={newFlavorName}
                      onChange={(event) => setNewFlavorName(event.target.value)}
                      placeholder="Ej. Dulce de leche"
                      required
                    />
                  </label>
                  <div className="form-actions">
                    <button type="button" className="button-secondary" onClick={() => setShowAddFlavor(false)}>
                      Cancelar
                    </button>
                    <button type="submit" className="button-primary">
                      Guardar
                    </button>
                    <button
                      type="button"
                      className="button-trash"
                      onClick={() => setNewFlavorName('')}
                      aria-label="Eliminar texto de sabor"
                    >
                      🗑
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <ul className="flavor-list">
            {flavors.map((product) => (
              <li key={product.id} className="flavor-item">
                <span>{product.name}</span>
                <button
                  type="button"
                  className="button-trash small"
                  onClick={() => deleteFlavor(product.id)}
                  aria-label={`Eliminar sabor ${product.name}`}
                >
                  🗑
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </section>

    </main>
  )
}
