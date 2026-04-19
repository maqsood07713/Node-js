import express from 'express'

const app = express()

app.use((req, res, next) => {
  console.log('Middleware is running ...')
  next()
})

app.get('/home', (req, res, next) => {
  try {
    res.send('Home Page')
  } catch (error) {
    next(error)
  }
})


app.get('/about', (req, res,next) => {
  try{
  res.send('About Page')
} catch (error) {
  next(error)
}
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})

app.use((err, req, res, next) =>{
    res.status(500).send('Something went wrong!')
})
