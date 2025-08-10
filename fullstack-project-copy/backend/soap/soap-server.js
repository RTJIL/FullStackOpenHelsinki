const soap = require('soap')
const http = require('http')
const fs = require('fs')
const path = require('path')

const service = {
  ProductService: {
    ProductServiceSoapPort: {
      GetProducts: () => ({
        products: 'Product A, Product B' // just a string to match WSDL type
      })
    }
  }
}

const xml = fs.readFileSync(path.join(__dirname, 'service.wsdl'), 'utf8')

const server = http.createServer((req, res) => res.end('404: Not Found'))

soap.listen(server, '/wsdl', service, xml)

server.listen(8001, () => {
  console.log('✅ SOAP service running at http://localhost:8001/wsdl')
})
