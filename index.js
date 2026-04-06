import 'dotenv/config'
import express from 'express'
import path from 'path'
import userRoute from './routes/user.js'
import blogRoute from './routes/blog.js'
import mongoose from 'mongoose'
import cookieParser from 'cookie-parser'
import Blog from './models/blog.js'
import { checkForAuthenticationCookie } from './middlewares/authentication.js'

mongoose.connect(`${process.env.MONGODB_URI}`)
.then(e=> console.log('mongo db connected'))



const app = express()
app.set('view engine', 'ejs');
app.set('views' , path.resolve('./views'))

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(checkForAuthenticationCookie('token'))
app.use(express.static('public'))

app.use('/user', userRoute)
app.use('/add-blog',blogRoute)

app.get('/', async (req, res) => {
  const allBlogs = await Blog.find({}).populate("createdBy")
  res.render('home',{
    user : req.user,
    blogs: allBlogs
  })
})

app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.Port}`)
})