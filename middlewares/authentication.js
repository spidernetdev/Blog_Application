import { validateToken } from '../services/auth.js'

function checkForAuthenticationCookie(cookieName){
    return (req ,res ,next)=>{
        const tokenCookieValue = req.cookies[cookieName];
        if(!tokenCookieValue){
           
        }
        
        try{
            const userPayload = validateToken(tokenCookieValue)
            req.user = userPayload
        }catch(err){}
        next()
    }
}

export {checkForAuthenticationCookie}