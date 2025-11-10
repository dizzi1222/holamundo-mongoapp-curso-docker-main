// asi se ponen comentarios
import express from 'express'
import mongoose from 'mongoose'

// express conecta mongo

const Animal = mongoose.model('Animal', new mongoose.Schema({
  tipo: String,
  estado: String,
}))

const app = express()

// aqui va la password y el nombre [diego {name} y 12345678 como la {password}]
mongoose.connect('mongodb://diego:12345678@monguito:27017/miapp?authSource=admin')

app.get('/', async (_req, res) => {
  console.log('listando... chanchitos...')
  const animales = await Animal.find();
  return res.send(animales)
})
app.get('/crear', async (_req, res) => {
  console.log('creando...')
  await Animal.create({ tipo: 'Chanchito', estado: 'Feliz' })
  return res.send('ok')
})

// 3000 es la direccion que vamos a usar[http://localhost:3000/] para poder ver los cambios en la app
app.listen(3000, () => console.log('listening...'))
// seguira siendo 3000 aunque sea 
