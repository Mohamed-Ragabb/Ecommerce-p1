import { toast } from 'sonner';
import { JwtPayload } from './../node_modules/jwt-decode/build/cjs/index.d';
import { log } from "console";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { email, json } from "zod";
import { jwtDecode } from "jwt-decode";

 export const authOption : NextAuthOptions={
  pages:{
    signIn:'/login'
  }, 
    providers:[
        Credentials({
            name:"Credentials",
            credentials:{
                email:{},
                password:{},
            },
            authorize:async (Credentials)=>{
              let response= await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
                method:"POST",
                body:JSON.stringify({
                    email:Credentials?.email,
                    password:Credentials?.password
                }),
                headers:{"Content-Type":"application/json"},
              });
              let payload = await response.json();
              console.log(payload)
              if(payload.message ==='success'){
                const decodedToken:{id:string} = jwtDecode(payload.token);                
                return {
                  id:decodedToken?.id, 
                  user:payload.user,
                  token :payload.token,
                };
              }
              else{
                throw new Error(payload.message || "wrong credentials")
              }
              // return null
            }
        })
    ],


    callbacks: {
      async jwt({token,user}){

        if(user){
        token.user=user?.user;
        token.token=user?.token;
        }
        return token;
      },
      async session({ session, token }) {
      
          session.user=token.user;
       
      return session;
    },
    },
 }