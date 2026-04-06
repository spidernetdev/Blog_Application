import mongoose from 'mongoose'
import { error } from 'node:console';
import { createHmac, randomBytes } from "node:crypto";
import { generateUserToken } from '../services/auth.js';



const userSchema = new mongoose.Schema({
    fullName:{
        type : String,
        required : true
    },
    email : {
        type :String,
        required : true,
        unique : true
    },
    salt:{
        type :String,
        
    },
    password :{
        type :String,
        required :true 
    },
    profileImageUrl : {
        type: String,
        default: "/Images/avatar.webp"
    },
    role : {
        type: String,
        enum: ["USER" ,"ADMIN"],
        default :"USER"
    } 
},{timestamps : true});

userSchema.pre("save", function (next){
    const user =this

    if (!user.isModified("password")) return ;

    const salt = randomBytes(16).toString()
    const hashedPassword = createHmac('sha256', salt)
               .update(user.password)
               .digest('hex');

    this.salt =salt
    this.password = hashedPassword 
})

userSchema.static('matchedPasswordAndGenerateToken' , async function(email , password){
    const user = await this.findOne({email})
    if(!user) throw new Error ("user not found");

    const salt = user.salt
    const hashedPassword = user.password

    const userProvidedHash = createHmac('sha256', salt)
               .update(password)
               .digest('hex');
    if (hashedPassword !== userProvidedHash) throw new Error("invalid password")

    const token = generateUserToken(user)
    return token

});


const User = mongoose.model("user", userSchema);

export default User;