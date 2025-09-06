"use server"
import { log } from "console";
import { decode } from  "next-auth/jwt";
import { cookies } from "next/headers";



export default async function getMyToken (){
    try {

    let decodedToken = (await cookies()).get('next-auth.session-token')?.value || (await cookies()).get('__Secure-next-auth.session-token')?.value;

    
     console.log("ennnnnnnnnnnnnnc",process.env.AUTH_SECRET)
    // if(!decodedToken)return null


    
    
    let token =await decode({token:decodedToken , secret:process.env.AUTH_SECRET!})
    console.log("yeeeeeeeeeeeeeeeeeeeeeeees")
     
    return token?.token||null;
   
    

    }
    
    catch (err) {
        return null;
    }  
} 
