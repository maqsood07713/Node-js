import express from 'express'

const app = express()

app.use((req, res, next) => {
  console.log('Middleware is running ...')
  next()
})

app.get('/home', (req, res) => {
  res.send('Home Page')
})


app.get('/about', (req, res) => {
  res.send('About Page')
})
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
