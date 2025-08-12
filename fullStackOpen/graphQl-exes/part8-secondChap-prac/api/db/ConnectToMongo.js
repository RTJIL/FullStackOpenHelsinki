import 'dotenv/config'
import mongoose from 'mongoose'

const ConnectToMongo = async () => {
  mongoose.set('strictQuery', false)
  mongoose.set('debug', true)

  const MONGODB_URI = process.env.MONGODB_URI

  console.log('connecting to', MONGODB_URI)

  try {
    mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')
  } catch (err) {
    console.log('⛔ Error connection to MongoDB:', err.message)
    process.exit(1)
  }
}

export default ConnectToMongo
