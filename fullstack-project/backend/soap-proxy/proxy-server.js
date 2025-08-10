// backend/soap-proxy/proxy-server.js
const express = require("express")
const soap = require("soap")
const app = express()
const port = 5001

const wsdlUrl = "http://example.com/soap?wsdl" // Replace with actual WSDL URL

app.get("/api/soap-products", (req, res) => {
  soap.createClient(wsdlUrl, (err, client) => {
    if (err) {
      return res.status(500).send(err)
    }
    client.GetProducts({}, (err, result) => {
      if (err) {
        return res.status(500).send(err)
      }
      res.json(result)
    })
  })
})

app.listen(port, () => {
  console.log(`SOAP Proxy server running at http://localhost:${port}`)
})
