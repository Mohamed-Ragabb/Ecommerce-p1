"use client"

import React, { useContext } from 'react'
import logo from '../../../../public/images/freshcart-logo.svg'
import Image from 'next/image'
import Link from 'next/link'
import { signOut, useSession } from "next-auth/react"
import { CartContext } from '@/context/CartContex'

export default function Navbar() {
  const {numberOfCartItems}= useContext(CartContext)
    const { data: session, status } = useSession()
  
      function logout(){
        signOut({callbackUrl:"/login"})
      }

  return (
    <nav className=' bg-emerald-500 text-white '>
      <div className='container w-full lg:w-[80%] mx-auto p-4 flex-col flex  lg:flex-row gap-4 justify-between items-center'>
        <div className='left'>
          <ul className='gap-2 lg:gap-6 flex items-center'>
            <li><Link href="/"><Image src={logo}alt="" /></Link></li>
            <li><Link href='/'>Home</Link></li>

            {session&&(<li><Link className='relative' href='/cart'>Cart 
            {numberOfCartItems> 0  && <span className=' absolute top-[-10px] end-[-10px] flex size-5 bg-white text-emerald-600 rounded-full justify-center items-center'>
            {numberOfCartItems}</span>}
            </Link></li>)}
            <li><Link href='/products'>Products</Link></li>
            <li><Link href='/categories'>Categories</Link></li>
            <li><Link href='/brands'>Brands</Link></li>
          </ul>
        </div>
        <div className='right'>
          <ul className='gap-4 flex'>
            {!session?(            
            <>
            <li><i className='fab fa-facebook'></i></li>
            <li><i className='fab fa-twitter'></i></li>
            <li><i className='fab fa-instagram'></i></li>
            <li><i className='fab fa-tiktok'></i></li>
            <li><i className='fab fa-linkedin'></i></li>
            <li><Link href="/register">Register</Link></li>
            <li><Link href="/login">Login</Link></li>
            </>
            ):(
            <>
              <li><span className='cursor-pointer' onClick={logout}>Signout</span></li>
            {session &&<li>Hi {session.user.name}</li>}
            </>
          )}



          </ul>
        </div>
      </div>
    </nav>
  )
}
