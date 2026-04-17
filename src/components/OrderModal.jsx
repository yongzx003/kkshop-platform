import { useState } from 'react'
import './OrderModal.css'

const isKg = product => product.type === 'kg'

export default function OrderModal({ product, vendor, onClose }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [qty, setQty] = useState(1)
  const [weight, setWeight] = useState(0.5)
  const [remark, setRemark] = useState('')
  const [errors, setErrors] = useState({})

  const kgBased = isKg(product)

  function validate() {
    const e = {}
    if (!name.trim()) e.name = 'Please enter your name'
    if (!phone.trim() || !/^[0-9+\s-]{8,15}$/.test(phone.trim())) e.phone = 'Invalid phone number'
    if (!kgBased && qty < 1) e.qty = 'Quantity must be at least 1'
    if (kgBased && weight < 0.1) e.weight = 'Weight must be at least 0.1 kg'
    return e
  }

  function getTotal() {
    return kgBased
      ? (product.price * weight).toFixed(2)
      : (product.price * qty).toFixed(2)
  }

  function handleOrder() {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }

    const total = getTotal()
    const orderLine = kgBased
      ? `⚖️ Weight: ${weight} kg`
      : `🔢 Quantity: ${qty}`

    const lines = [
      `🛒 *NEW ORDER from KKShop*`,
      ``,
      `📦 Product: ${product.name}`,
      `💰 Price: RM ${product.price.toFixed(2)} / ${product.unit}`,
      orderLine,
      `💵 Total: RM ${total}`,
      ``,
      `👤 Customer Name: ${name.trim()}`,
      `📱 Phone: ${phone.trim()}`,
    ]
    if (remark.trim()) {
      lines.push(``, `📝 Remark: ${remark.trim()}`)
    }
    lines.push(``, `Thank you! Please confirm this order. 🙏`)

    const message = lines.join('\n')
    const waNumber = vendor.whatsapp.replace(/\D/g, '')
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Place Order">
        <div className="modal-header">
          <h2 className="modal-title">Place Order</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-product-summary">
          <span className="modal-product-icon">🥑</span>
          <div>
            <p className="modal-product-name">{product.name}</p>
            <p className="modal-product-price">RM {product.price.toFixed(2)} / {product.unit}</p>
          </div>
        </div>

        <div className="modal-body">
          <div className="field-group">
            <label className="field-label" htmlFor="order-name">
              Your Name <span className="req">*</span>
            </label>
            <input
              id="order-name"
              className={`field-input ${errors.name ? 'field-error' : ''}`}
              type="text"
              placeholder="e.g. John Doe"
              value={name}
              onChange={e => { setName(e.target.value); setErrors(v => ({ ...v, name: '' })) }}
              autoComplete="name"
            />
            {errors.name && <p className="error-msg">{errors.name}</p>}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="order-phone">
              Phone Number <span className="req">*</span>
            </label>
            <input
              id="order-phone"
              className={`field-input ${errors.phone ? 'field-error' : ''}`}
              type="tel"
              placeholder="e.g. 011-2345 6789"
              value={phone}
              onChange={e => { setPhone(e.target.value); setErrors(v => ({ ...v, phone: '' })) }}
              autoComplete="tel"
              inputMode="tel"
            />
            {errors.phone && <p className="error-msg">{errors.phone}</p>}
          </div>

          {kgBased ? (
            <div className="field-group">
              <label className="field-label" htmlFor="order-weight">
                Weight (kg) <span className="req">*</span>
              </label>
              <div className="qty-control">
                <button
                  className="qty-btn"
                  onClick={() => setWeight(w => Math.max(0.1, parseFloat((w - 0.5).toFixed(1))))}
                  aria-label="Decrease weight"
                >−</button>
                <input
                  id="order-weight"
                  className="qty-input"
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={weight}
                  onChange={e => {
                    const v = parseFloat(e.target.value)
                    setWeight(isNaN(v) ? 0.1 : Math.max(0.1, v))
                    setErrors(prev => ({ ...prev, weight: '' }))
                  }}
                  inputMode="decimal"
                />
                <button
                  className="qty-btn"
                  onClick={() => setWeight(w => parseFloat((w + 0.5).toFixed(1)))}
                  aria-label="Increase weight"
                >+</button>
              </div>
              {errors.weight && <p className="error-msg">{errors.weight}</p>}
            </div>
          ) : (
            <div className="field-group">
              <label className="field-label" htmlFor="order-qty">
                Quantity <span className="req">*</span>
              </label>
              <div className="qty-control">
                <button
                  className="qty-btn"
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >−</button>
                <input
                  id="order-qty"
                  className="qty-input"
                  type="number"
                  min="1"
                  value={qty}
                  onChange={e => {
                    setQty(Math.max(1, parseInt(e.target.value) || 1))
                    setErrors(prev => ({ ...prev, qty: '' }))
                  }}
                  inputMode="numeric"
                />
                <button
                  className="qty-btn"
                  onClick={() => setQty(q => q + 1)}
                  aria-label="Increase quantity"
                >+</button>
              </div>
              {errors.qty && <p className="error-msg">{errors.qty}</p>}
            </div>
          )}

          <div className="field-group">
            <label className="field-label" htmlFor="order-remark">
              Note / Remark
              <span className="field-label-optional"> (optional)</span>
            </label>
            <textarea
              id="order-remark"
              className="field-input field-textarea"
              placeholder="Any special requests or notes..."
              value={remark}
              onChange={e => setRemark(e.target.value)}
              rows={3}
            />
          </div>

          <div className="order-total">
            <span>Total</span>
            <span className="order-total-amount">RM {getTotal()}</span>
          </div>
        </div>

        <div className="modal-footer">
          <button className="whatsapp-btn" onClick={handleOrder}>
            <span className="wa-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </span>
            Send Order via WhatsApp
          </button>
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  )
}
