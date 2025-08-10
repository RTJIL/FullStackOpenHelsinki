// backend/rest-api/server.js
const express = require("express")
const app = express()
const port = 5000
const cors = require("cors")

app.use(cors())

app.use(express.json())

app.get("/api/products", (req, res) => {
  res.json([
    { id: 1, name: "Product A" },
    { id: 2, name: "Product B" },
  ])
})

app.listen(port, () => {
  console.log(`REST API server running at http://localhost:${port}`)
})
