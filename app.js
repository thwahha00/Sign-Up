const express = require('express')
const path = require('path')
const app = express()
const db = require('./config/connection')
const signupRouter = require('./routes/signup')

app.use(express.urlencoded({ extended: false }))
app.use(express.json())

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use('/', signupRouter)

let port = process.env.PORT || 3000;


db.connect()

const PORT = 3000
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})