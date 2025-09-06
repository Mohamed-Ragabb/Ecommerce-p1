'use client'

import React from 'react'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { email } from 'zod'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'
import { loginSchema, loginSchemaType } from '@/Schema/login.schema'
import {signIn} from "next-auth/react"
export default function Login() {
  let router = useRouter()
  const form = useForm<loginSchemaType>({
    defaultValues:{
      email :"",
      password :"",
    },
    resolver: zodResolver(loginSchema)
  });
  async function handelLogin(values:loginSchemaType){
    console.log(values);
    
    let response= await signIn("credentials",{
      email : values.email,
      password : values.password,
      redirect : false,
      callbackUrl : "/",
    })
    console.log(response);
    
    if(response?.ok){
      toast.success("You LogedIn ",{position:"top-center",duration:2000});
      window.location.href='/';

    }
    else{
      toast.error(response?.error,{position:"top-center",duration:2000});
    }



    // try{
    //       let res= await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin',values)
    // if(res.data.message==='success'){
    //   toast.success("You Login Successfully",{ position:"top-center",duration:3000})
    //   router.push('/')
    // }
    // }
    // catch(error){
    //   toast.error("Event has been created.",{position:"top-center",duration:3000})
    // }
    
  }
  return <>
  <div className='w-1/2 mx-auto my-12'>
  <h1 className='text-3xl text-center font-bold'>Login Now</h1>
  <Form {...form}>
    <form onSubmit={form.handleSubmit(handelLogin)} >
              <FormField
            control={form.control}
            name="email"
            render={({field}) => (
              <FormItem>
                <FormLabel >Email:</FormLabel>
                <FormControl>
                  <Input type='email' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )} 
          />
              <FormField
            control={form.control}
            name="password"
            render={({field}) => (
              <FormItem>
                <FormLabel >Password:</FormLabel>
                <FormControl>
                  <Input type='password' {...field}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )} 
          />
          <Button className='mt-4 cursor-pointer w-full'>Login </Button>
    </form>
     
  </Form>
  </div>
  </>
}
