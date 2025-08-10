// frontend/src/App.jsx
import { useEffect, useState } from "react"
import axios from "axios"

function App() {
  const [restProducts, setRestProducts] = useState([])
  const [soapProducts, setSoapProducts] = useState([])

  useEffect(() => {
    // Fetch REST products
    axios
      .get("/api/products")
      .then((res) => setRestProducts(res.data))
      .catch((err) => console.error(err))

    // Fetch SOAP products
    axios
      .get("/api/soap-products")
      .then((res) => setSoapProducts(res.data))
      .catch((err) => console.error(err))
  }, [])

  return (
    <div>
      <h1>REST Products</h1>
      <ul>
        {restProducts.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>

      <h1>SOAP Products</h1>
      <ul>
        {soapProducts.map((product, index) => (
          <li key={index}>{product.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
