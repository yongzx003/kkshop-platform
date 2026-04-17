import { useState } from 'react'
import OrderModal from './OrderModal'
import './StallPage.css'

export default function StallPage({ vendor, onBack }) {
  const [orderProduct, setOrderProduct] = useState(null)

  return (
    <div className="stall">
      <header className="stall-header">
        <button className="back-btn" onClick={onBack} aria-label="Back">
          ‹ Back
        </button>
        <div className="stall-header-info">
          <div className="stall-photo">
            {vendor.photo
              ? <img src={vendor.photo} alt={vendor.name} />
              : <div className="stall-photo-placeholder">🏪</div>
            }
          </div>
          <h1 className="stall-name">{vendor.name}</h1>
          <p className="stall-tagline">{vendor.tagline}</p>
          <p className="stall-description">{vendor.description}</p>
        </div>
      </header>

      <main className="stall-main">
        <h2 className="section-title">Our Products</h2>
        <div className="product-list">
          {vendor.products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onOrder={() => setOrderProduct(product)}
            />
          ))}
        </div>
      </main>

      {orderProduct && (
        <OrderModal
          product={orderProduct}
          vendor={vendor}
          onClose={() => setOrderProduct(null)}
        />
      )}
    </div>
  )
}

function ProductCard({ product, onOrder }) {
  return (
    <div className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
      <div className="product-photo">
        {product.photo
          ? <img src={product.photo} alt={product.name} />
          : <div className="product-photo-placeholder">🥑</div>
        }
        {!product.inStock && (
          <div className="sold-out-overlay">Sold Out</div>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-bottom">
          <div className="product-price-block">
            <span className="product-price">RM {product.price.toFixed(2)}</span>
            <span className="product-unit">/ {product.unit}</span>
          </div>
          {product.inStock
            ? (
              <button className="order-btn" onClick={onOrder}>
                Order via WhatsApp
              </button>
            )
            : (
              <span className="out-of-stock-label">Sold Out</span>
            )
          }
        </div>
      </div>
    </div>
  )
}
