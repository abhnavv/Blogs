require('dotenv').config()
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const router = require('./routes/route')

require('./config/db')

const server = express()

server.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`)
  next()
})
server.use(cors())
server.use(express.json())

// resolve api(get request to http://localhost:3000/) using express
server.get('/', (req, res) => {
  res.status(200).send(`<h1>Server running and waiting for client request</h1>`)
})

server.use(router)

const PORT = process.env.PORT || 4000

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT} and waiting for client request..`)
})
