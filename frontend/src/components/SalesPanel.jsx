import { useEffect, useState } from 'react'

export default function SalesPanel({ orders, flavors, onAddOrder, onEditOrder, onClearOrders }) {
  const debtOrders = orders.filter((order) => order.debt)
  const [price, setPrice] = useState(10000)
  const [isEditingPrice, setIsEditingPrice] = useState(false)
  const [draftPrice, setDraftPrice] = useState(price)
  const [isAddingOrder, setIsAddingOrder] = useState(false)
  const [newCustomer, setNewCustomer] = useState('')
  const [newItems, setNewItems] = useState([{ flavor: flavors?.[0]?.name || '', quantity: 1 }])
  const [newStatus, setNewStatus] = useState('pagado')

  const availableFlavors = flavors?.length ? flavors : [{ id: 'default', name: 'Sin sabores' }]

  useEffect(() => {
    if (availableFlavors.length > 0 && newItems.length === 0) {
      setNewItems([{ flavor: availableFlavors[0].name, quantity: 1 }])
    }
  }, [availableFlavors, newItems.length])
  const [editingOrder, setEditingOrder] = useState(null)
  const [editCustomer, setEditCustomer] = useState('')
  const [editFlavor, setEditFlavor] = useState('')
  const [editQuantity, setEditQuantity] = useState(1)
  const [editStatus, setEditStatus] = useState('pagado')

  const savePrice = () => {
    const parsed = Number(draftPrice)
    if (!Number.isNaN(parsed) && parsed > 0) {
      setPrice(parsed)
    }
    setIsEditingPrice(false)
  }

  const openEditOrder = (order) => {
    setEditingOrder(order)
    setEditCustomer(order.customer)
    setEditFlavor(order.flavor)
    setEditQuantity(order.quantity)
    setEditStatus(order.debt ? 'debe' : 'pagado')
  }

  const closeEditOrder = () => {
    setEditingOrder(null)
  }

  const saveOrderChanges = () => {
    if (!editingOrder) return
    const updated = {
      ...editingOrder,
      customer: editCustomer.trim() || editingOrder.customer,
      flavor: editFlavor.trim() || editingOrder.flavor,
      quantity: Number(editQuantity) || editingOrder.quantity,
      debt: editStatus === 'debe',
    }
    onEditOrder(updated)
    closeEditOrder()
  }

  const addOrderItem = () => {
    setNewItems((current) => [...current, { flavor: flavors?.[0]?.name || '', quantity: 1 }])
  }

  const updateOrderItem = (index, field, value) => {
    setNewItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: field === 'quantity' ? Number(value) : value } : item
      )
    )
  }

  const removeOrderItem = (index) => {
    setNewItems((current) => current.filter((_, itemIndex) => itemIndex !== index))
  }

  const openNewOrderForm = () => {
    setNewCustomer('')
    setNewItems([{ flavor: availableFlavors[0].name, quantity: 1 }])
    setNewStatus('pagado')
    setIsAddingOrder(true)
  }

  const closeNewOrderForm = () => {
    setIsAddingOrder(false)
  }

  const saveNewOrder = () => {
    if (!newCustomer.trim()) return
    const flavorSummary = newItems
      .map((item) => `${item.quantity}x ${item.flavor}`)
      .join(', ')
    const totalQuantity = newItems.reduce((sum, item) => sum + Number(item.quantity), 0)

    const newOrder = {
      id: `${Date.now()}-${Math.random()}`,
      customer: newCustomer.trim(),
      flavor: flavorSummary,
      quantity: totalQuantity,
      debt: newStatus === 'debe',
    }

    onAddOrder(newOrder)
    closeNewOrderForm()
  }

  return (
    <article className="sales-panel">
      <div className="section-header sales-header">
        <div>
          <h2>Ventas registradas</h2>
          <p className="section-subtitle">Registra pedidos con varios sabores y cantidades distintas.</p>
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={openNewOrderForm}
          aria-label="Agregar pedido"
          title="Agregar un nuevo pedido"
        >
          +
        </button>
      </div>

      <div className="price-row">
        <button type="button" className="button-primary price-button">
          {price.toLocaleString('es-CL')}
        </button>
        <button
          type="button"
          className="button-pencil"
          onClick={() => {
            setDraftPrice(price)
            setIsEditingPrice(true)
          }}
          aria-label="Editar precio"
        >
          ✎
        </button>
      </div>

      {isEditingPrice && (
        <div className="form-overlay" onClick={() => setIsEditingPrice(false)}>
          <div className="order-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="close-modal" onClick={() => setIsEditingPrice(false)}>
              ×
            </button>
            <h3>Editar precio del postre</h3>
            <label>
              Precio
              <input
                type="number"
                min="1"
                value={draftPrice}
                onChange={(event) => setDraftPrice(event.target.value)}
                className="price-input"
              />
            </label>
            <div className="form-actions">
              <button type="button" className="button-secondary" onClick={() => setIsEditingPrice(false)}>
                Cancelar
              </button>
              <button type="button" className="button-primary" onClick={savePrice}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="sales-summary">
        <div>
          <strong>{orders.length}</strong>
          <span>ventas totales</span>
        </div>
        <div>
          <strong>{debtOrders.length}</strong>
          <span>deben</span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-sales">
          <p>No hay ventas registradas aún.</p>
          <small>No se ha registrado ningún pedido todavía.</small>
        </div>
      ) : (
        <>
          <div className="sales-table-wrapper">
            <table className="sales-table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Sabor</th>
                  <th>Cantidad</th>
                  <th>Estado</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className={order.debt ? 'row-debt' : ''}>
                    <td>{order.customer}</td>
                    <td>
                      {String(order.flavor)
                        .split(/,\s*/)
                        .map((item, index) => (
                          <div key={index}>{item}</div>
                        ))}
                    </td>
                    <td>{order.quantity}</td>
                    <td>{order.debt ? 'Debe' : 'Pagado'}</td>
                    <td>
                      <button
                        type="button"
                        className="button-pencil small"
                        onClick={() => openEditOrder(order)}
                        aria-label={`Editar pedido de ${order.customer}`}
                      >
                        ✎
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button type="button" className="button-secondary clear-sales-button" onClick={onClearOrders}>
            Eliminar todas las ventas
          </button>
        </>
      )}

      {isAddingOrder && (
        <div className="form-overlay" onClick={closeNewOrderForm}>
          <div className="order-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="close-modal" onClick={closeNewOrderForm}>
              ×
            </button>
            <h3>Agregar pedido</h3>
            <form className="order-form" onSubmit={(event) => {
              event.preventDefault()
              saveNewOrder()
            }}>
              <label>
                Cliente
                <input
                  type="text"
                  value={newCustomer}
                  onChange={(event) => setNewCustomer(event.target.value)}
                  placeholder="Nombre del cliente"
                  required
                />
              </label>

              {newItems.map((item, index) => (
                <div key={`${item.flavor}-${index}`} className="order-item-row">
                  <label>
                    Sabor
                    <select
                      value={item.flavor}
                      onChange={(event) => updateOrderItem(index, 'flavor', event.target.value)}
                    >
                      {availableFlavors.map((product) => (
                        <option key={product.id} value={product.name}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Cantidad
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(event) => updateOrderItem(index, 'quantity', event.target.value)}
                    />
                  </label>
                  {newItems.length > 1 && (
                    <button
                      type="button"
                      className="button-trash small"
                      onClick={() => removeOrderItem(index)}
                      aria-label="Eliminar sabor del pedido"
                    >
                      🗑
                    </button>
                  )}
                </div>
              ))}

              <button type="button" className="button-secondary add-item-button" onClick={addOrderItem}>
                Añadir otro sabor
              </button>

              <label>
                Estado
                <select value={newStatus} onChange={(event) => setNewStatus(event.target.value)}>
                  <option value="pagado">Pagado</option>
                  <option value="debe">Debe</option>
                </select>
              </label>

              <div className="form-actions">
                <button type="button" className="button-secondary" onClick={closeNewOrderForm}>
                  Cancelar
                </button>
                <button type="submit" className="button-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingOrder && (
        <div className="form-overlay" onClick={closeEditOrder}>
          <div className="order-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="close-modal" onClick={closeEditOrder}>
              ×
            </button>
            <h3>Editar pedido</h3>
            <form className="order-form" onSubmit={(event) => {
              event.preventDefault()
              saveOrderChanges()
            }}>
              <label>
                Cliente
                <input
                  type="text"
                  value={editCustomer}
                  onChange={(event) => setEditCustomer(event.target.value)}
                  required
                />
              </label>

              <label>
                Sabor
                <input
                  type="text"
                  value={editFlavor}
                  onChange={(event) => setEditFlavor(event.target.value)}
                  required
                />
              </label>

              <label>
                Cantidad
                <input
                  type="number"
                  min="1"
                  value={editQuantity}
                  onChange={(event) => setEditQuantity(event.target.value)}
                  required
                />
              </label>

              <label>
                Estado
                <select value={editStatus} onChange={(event) => setEditStatus(event.target.value)}>
                  <option value="pagado">Pagado</option>
                  <option value="debe">Debe</option>
                </select>
              </label>

              <div className="form-actions">
                <button type="button" className="button-secondary" onClick={closeEditOrder}>
                  Cancelar
                </button>
                <button type="submit" className="button-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </article>
  )
}
