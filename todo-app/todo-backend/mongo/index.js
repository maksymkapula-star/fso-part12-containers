const mongoose = require('mongoose')
const Todo = require('./models/Todo')
const { MONGO_URL } = require('../util/config')

// On a fresh volume Mongo creates the app user only after its init script runs,
// so the first attempts can fail authentication: keep retrying instead of giving up.
const connect = () => {
  mongoose.connect(MONGO_URL).catch((error) => {
    console.log('MongoDB connection failed, retrying in 2s:', error.message)
    setTimeout(connect, 2000)
  })
}

if (MONGO_URL && !mongoose.connection.readyState) {
  connect()
}

module.exports = {
  Todo
}
