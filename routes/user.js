import Router from 'express'
import User from '../models/user.js'
const router = Router()

router.get('/signup' , (req,res) =>{
    res.render("partials/signup")
})

router.post('/signup', async(req,res) =>{
    const {fullName, email , password} = req.body
    const user = await User.create({
        fullName,
        email,
        password
    }) 
    const token = await User.matchedPasswordAndGenerateToken(email, password)
    return res.cookie('token', token).redirect('/')
})

router.post('/login',async (req,res) =>{
    const {email , password} = req.body
    try{
    const token = await User.matchedPasswordAndGenerateToken(email , password)
    console.log(token)
    if(token) return res.cookie('token' , token).redirect('/')
        
    }catch(err){
        return res.render("partials/login" ,{
             error : "Invalid Email or Password"
        })
       
    }
    
})

router.get('/login', (req,res)=>{
    res.render("partials/login")
})

router.get('/logout' ,(req,res) =>{
    res.clearCookie('token').redirect('/')
})
export default router;