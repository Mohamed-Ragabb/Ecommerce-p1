import { authOption } from '@/auth'
import { getServerSession } from 'next-auth'
import React from 'react'

export default async function Brands() {
  let session =  await getServerSession(authOption);
  console.log(session);
  
  return (
    <div>
      Brands
    </div>
  )
}
