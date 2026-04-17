import { useState } from 'react'
import vendors from './data/vendors.json'
import HomePage from './components/HomePage'
import StallPage from './components/StallPage'
import './App.css'

export default function App() {
  const [currentVendor, setCurrentVendor] = useState(null)

  if (currentVendor) {
    const vendor = vendors.find(v => v.id === currentVendor)
    return <StallPage vendor={vendor} onBack={() => setCurrentVendor(null)} />
  }

  return <HomePage vendors={vendors} onSelectVendor={setCurrentVendor} />
}
