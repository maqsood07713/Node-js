import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello There is any think you need...')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
