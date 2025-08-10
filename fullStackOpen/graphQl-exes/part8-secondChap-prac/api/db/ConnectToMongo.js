import 'dotenv/config'
import mongoose from 'mongoose'

const ConnectToMongo = async () => {
  mongoose.set('strictQuery', false)
  
  const MONGODB_URI = process.env.MONGODB_URI
  
  console.log('connecting to', MONGODB_URI)

  try {
    mongoose.connect(MONGODB_URI)
    console.log('connected to MongoDB')
  } catch (err) {
    console.log('error connection to MongoDB:', err.message)
    process.exit(1)
  }
}

export default ConnectToMongo
