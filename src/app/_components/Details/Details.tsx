import { Button } from '@/components/ui/button'
import { ProductType } from '@/types/product.type'
import React from 'react'
import AddBtn from '../AddBtn/AddBtn'

export default function Details({data}:{data:ProductType}) {
  return <>
        <div className="flex container w-full  lg:w-[60%] mx-auto p-4">
        <div className='w-1/4'>
        <div className=' p-4'>
            <img src={data.imageCover} className='w-full' alt="" />
        </div>
        </div>
        <div className='w-3/4 '>
        <div className=' p-4'>
          <h1>{data.title}</h1> 
          <p className='text-2xl font-bold my-2'>{data.description}</p>
          <p className='text-emerald-600 my-2'>{data.category.name}</p>
          <div className="flex justify-between w-full my-4">
                  <span>{data.price}EGP</span>
                  <span>
                    {data.ratingsAverage}{" "}
                    <i className="fas fa-star text-yellow-500"></i>
                  </span>
                </div>
                <AddBtn id= {data.id}/>
        </div>
        </div>
      </div>
  </>

}
