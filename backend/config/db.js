const mongoose = require('mongoose')

const connection_string = process.env.DBConnectionString

mongoose.set('bufferTimeoutMS', 3000)

mongoose
  .connect(connection_string, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('Server connected to MongoDB')
  })
  .catch((err) => {
    console.log('Connection Failed')
    console.log(err)
  })
