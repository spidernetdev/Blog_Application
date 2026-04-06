import JWT from 'jsonwebtoken';

const secretKey = "PushkarBlogApplication"

function generateUserToken(user){
    const payload = {
        _id : user.id,
        email : user.email,
        profileImageUrl : user.profileImageUrl,
        role : user.role
    };
    const token = JWT.sign(payload , secretKey,{
        expiresIn : '1h',
    });
    return token;
}

function validateToken(token){
    try{
         const payload = JWT.verify(token , secretKey)
        return payload;
    }catch(err){
        console.log("token expired")
    }
}
   

export {generateUserToken , validateToken}