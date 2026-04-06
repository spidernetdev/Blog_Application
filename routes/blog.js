import Router from 'express'
import Blog from '../models/blog.js'
import multer from 'multer'
import path from 'path'
import Comment from '../models/comment.js'

const router = Router()

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads/`))
  },
  filename: function (req, file, cb) {
    const fileName =`${Date.now()}-${file.originalname}`
    cb(null , fileName)
  }
})

const upload = multer({ storage: storage })

router.get('/' , (req ,res) => {
    res.render("addblog" , {
        user : req.user
    })
})

router.post('/comment/:blogId' , async(req ,res) =>{
  
  const comment = await Comment.create({
    content : req.body.content,
    blogId : req.params.blogId,
    createdBy : req.user._id
  })
  return res.redirect(`/add-blog/${req.params.blogId}`)
})

router.post('/' , upload.single('file') , async (req,res) => {
    const {title , body}  = req.body
    const blog = await Blog.create({
        body,
        title,
        createdBy: req.user._id,
        coverImageURL: `/uploads/${req.file.filename}`
    })
    return res.redirect(`/`)
})

router.get('/:id' , async (req , res) =>{
  try {
    const blog = await Blog.findById(req.params.id).populate("createdBy")
    const comment = await Comment.find({ blogId : req.params.id}).populate("createdBy")
    
    if (!blog) {
      return res.status(404).render('404')  // Create a 404 page or redirect
    }
    
     
    return res.render('blog' , {
      user : req.user,
      blog,
      comment
    })
  } catch (error) {
    console.error(error)
    return res.status(500).render('error')  // Handle errors gracefully
  }
})




export default router;