const soap = require('soap')
const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
const PORT = 5001

app.get('/api/soap-products', (req, res) => {
  const url = 'http://localhost:8001/wsdl?wsdl'

  soap.createClient(url, (err, client) => {
    if (err) {
      console.error('❌ Failed to create SOAP client:', err)
      return res.status(500).send('SOAP client creation failed')
    }

    // Debug: log methods
    console.log('🧠 Available methods:', client.describe())

    if (!client.GetProducts) {
      console.error('❌ GetProducts not found')
      return res.status(500).send('Method GetProducts not found')
    }

    client.GetProducts({}, (err, result) => {
      if (err) {
        console.error('❌ SOAP call failed:', err)
        return res.status(500).send('SOAP call failed')
      }

      console.log('✅ SOAP Result:', result)
      res.json(result)
    })
  })
})

app.listen(PORT, () => {
  console.log(`✅ SOAP Proxy server running at http://localhost:${PORT}`)
})
