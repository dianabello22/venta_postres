import { useEffect, useState } from 'react'

export default function OrderForm({ products, selectedProductId, onAddOrder, onCancel }) {
  const [customer, setCustomer] = useState('')
  const [productId, setProductId] = useState(selectedProductId ?? products[0]?.id ?? '')
  const [quantity, setQuantity] = useState(1)
  const [debt, setDebt] = useState(false)

  useEffect(() => {
    if (selectedProductId) {
      setProductId(selectedProductId)
    }
  }, [selectedProductId])

  const handleSubmit = (event) => {
    event.preventDefault()
    const product = products.find((item) => item.id === Number(productId))
    if (!customer.trim() || !product || quantity <= 0) return

    onAddOrder({
      id: Date.now(),
      customer: customer.trim(),
      flavor: product.name,
      quantity: Number(quantity),
      debt,
    })

    setCustomer('')
    setQuantity(1)
    setDebt(false)
    if (onCancel) onCancel()
  }

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <label>
        Cliente
        <input
          type="text"
          value={customer}
          onChange={(event) => setCustomer(event.target.value)}
          placeholder="Nombre del cliente"
          required
        />
      </label>

      <label>
        Sabor
        <select value={productId} onChange={(event) => setProductId(event.target.value)}>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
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
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          required
        />
      </label>

      <label className="order-checkbox">
        <input type="checkbox" checked={debt} onChange={(event) => setDebt(event.target.checked)} />
        Queda debiendo
      </label>

      <div className="order-actions">
        <button type="submit" className="button-primary order-button">
          Registrar venta
        </button>
        {onCancel && (
          <button type="button" className="button-secondary cancel-button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
