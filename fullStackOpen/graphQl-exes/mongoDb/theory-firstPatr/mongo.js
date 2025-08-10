import 'dotenv/config'
import mongoose from 'mongoose'

const password = process.env.MONGO_PASS

const url = `mongodb+srv://rtjil:${password}@fullstackopen.gxtrz3u.mongodb.net/noteApp?retryWrites=true&w=majority&appName=FullStackOpen`

mongoose.set('strictQuery', false)

mongoose.connect(url)

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
})

const Note = mongoose.model('no', noteSchema) // factory function or class 
//creating document or connecting to existing, that will be plural lowercased name that u provide. Returning class to create new instance of document

/* const note = new Note({
  content: 'Hello world',
  important: false,
}) */
//creating instance for document returning

Note.find({}).then((result) => {
  result.forEach((note) => {
    console.log(note)
  })
  mongoose.connection.close()
})

/* console.log(note.toObject())

note.save().then((result) => {
  console.log('note saved!')
  mongoose.connection.close()
}) //event handler with object(s) data
 */
