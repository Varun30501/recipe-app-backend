require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const recipeRoutes = require('./routes/recipeRoutes')
const { errorHandler, notFound } = require('./middleware/errorHandler')


const app = express()

connectDB()

app.use(cors())
app.use(express.json())


app.use('/api/recipes', recipeRoutes)

app.get('/', (req, res) => res.json({ status: 'ok', message: 'Recipes API' }))


app.use(notFound)
app.use(errorHandler)


const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))