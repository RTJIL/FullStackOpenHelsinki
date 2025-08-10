import React, { useEffect, useState } from "react"
import axios from "axios"
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [restProducts, setRestProducts] = useState([])
  const [soapProducts, setSoapProducts] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    // REST API
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setRestProducts(res.data))
      .catch((err) => {
        console.error("REST API error:", err.message)
        setError("REST API failed")
      })

    // SOAP via proxy
    axios
      .get("http://localhost:5001/api/soap-products")
      .then((res) => {
        const raw = res.data.products
        const items =
          typeof raw === "string" ? raw.split(",").map((p) => p.trim()) : []

        setSoapProducts(items)
      })
      .catch((err) => console.error("SOAP API error:", err))
  }, [])

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Products Dashboard</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>REST Products</h2>
      {restProducts.length > 0 ? (
        <ul>
          {restProducts.map((p) => (
            <li key={p.id}>{p.name}</li>
          ))}
        </ul>
      ) : (
        <p>Loading REST products...</p>
      )}

      <h2>SOAP Products</h2>
      {soapProducts.length > 0 ? (
        <ul>
          {soapProducts.map((p, index) => (
            <li key={p.id || index}>{p.name || JSON.stringify(p)}</li>
          ))}
        </ul>
      ) : (
        <p>Loading SOAP products...</p>
      )}
    </div>
  )
}

export default App
