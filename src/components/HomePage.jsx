import './HomePage.css'

export default function HomePage({ vendors, onSelectVendor }) {
  return (
    <div className="home">
      <header className="home-header">
        <div className="header-logo">
          <span className="logo-icon">🛒</span>
          <span className="logo-text">KKShop</span>
        </div>
        <p className="header-tagline">Your Local Market</p>
      </header>

      <main className="home-main">
        <h2 className="section-title">Our Vendors</h2>
        <div className="vendor-list">
          {vendors.map(vendor => (
            <VendorCard key={vendor.id} vendor={vendor} onSelect={onSelectVendor} />
          ))}
        </div>
      </main>

      <footer className="home-footer">
        <p>© 2025 KKShop · Kota Kinabalu</p>
      </footer>
    </div>
  )
}

function VendorCard({ vendor, onSelect }) {
  const inStockCount = vendor.products.filter(p => p.inStock).length

  return (
    <button className="vendor-card" onClick={() => onSelect(vendor.id)}>
      <div className="vendor-card-photo">
        {vendor.photo
          ? <img src={vendor.photo} alt={vendor.name} />
          : <div className="vendor-photo-placeholder">🏪</div>
        }
      </div>
      <div className="vendor-card-info">
        <h3 className="vendor-name">{vendor.name}</h3>
        <p className="vendor-tagline">{vendor.tagline}</p>
        <div className="vendor-meta">
          <span className="vendor-categories">{vendor.categories.join(' · ')}</span>
          <span className="vendor-stock-badge">{inStockCount} items available</span>
        </div>
      </div>
      <div className="vendor-card-arrow">›</div>
    </button>
  )
}
