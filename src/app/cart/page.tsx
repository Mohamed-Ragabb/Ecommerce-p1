"use client";
import ClearCart from '@/CartActions/clearCart';
import getLoggedUserCart from '@/CartActions/getUserCart.action'
import RemoveItemFromCart from '@/CartActions/removeCartItem.action';
import { updateCartQuantity } from '@/CartActions/updateCartQuantity.action';
import { Button } from '@/components/ui/button';
import { CartContext } from '@/context/CartContex';
import { CartProductType } from '@/types/cart.type';
import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner';

export default  function Cart() {
  const [products ,setproducts]=useState([])
  const [isloading,setisloading]=useState(true)
  const [removeDesiable,setremoveDesiable]=useState(false)
  const [updateDesable, setupdateDesable] = useState(false)
  const [loadingUpdate, setloadingUpdate] = useState(false)
  const [currntId, setcurrntId] = useState("")
  const {numberOfCartItems,setNumberOfCartItems}=useContext(CartContext)
  const [total,settotal]=useState(0)
  async function getUserCart(){
    try{
    let res = await getLoggedUserCart();
    if(res.status==="success"){ 
      settotal(res.data.totalCartPrice);
           
      setproducts(res.data.products)
      setisloading(false)
    }
  }
  catch(err){
    console.log(err);
    
  }
    
  } 


  async  function deleteProduct(id:string){
    setremoveDesiable(true)
    setupdateDesable(true)
    let res = await RemoveItemFromCart(id);
    if(res.status==="success"){
      setproducts(res.data.products);
      toast.success("Product Deleted Successfully",{
        position:"top-center",
        duration:2000
      });
      let sum = 0;
      res.data.products.forEach((product:CartProductType)=>{
        sum+=product.count
      });
       getUserCart()
      setNumberOfCartItems(sum)
          setremoveDesiable(false) 
          setupdateDesable(false)
    }
    else{
      toast.error("cannot delete this product now !",{
        position:"top-center",
        duration:2000,
      }
      )
          setremoveDesiable(false)
          setupdateDesable(false)
    }
  }


  async function updateProduct(id:string,count:string ,sign:string){ 
    setcurrntId(id)
    setloadingUpdate(true)
    setupdateDesable(true)
    setremoveDesiable(true)
    let res = await updateCartQuantity(id,count)
    console.log(res);
    if(res.status==="success"){
      setproducts(res.data.products)
      toast.success("Quantity updated successfully",{
        position:"top-center",
        duration:2000
      });
      if(sign=== "+"){
        setNumberOfCartItems(numberOfCartItems + 1);
      }
      else if(sign=== "-"){
        setNumberOfCartItems(numberOfCartItems - 1)
      }
      getUserCart()
      setloadingUpdate(false)
      setupdateDesable(false)
      setremoveDesiable(false)

    }
    else{
      toast.error("cannot update this product",{
         position:"top-center",
        duration:2000}
      )
    }
    setloadingUpdate(false)
    setupdateDesable(false)
    setremoveDesiable(false)

  }
  async function clear() {
    let res= await ClearCart();
    if(res.message==="success"){
      setproducts([])
    }
  }

  useEffect(()=>{getUserCart();
  },[]);
  if(isloading){
     return <h1 className='text-center text-3xl font-bold my-12 text-slate-900'>
      Loading .........</h1>

  } 
  return(
  <>
  {products.length>0?( 
  <div className='w-2/3 mx-auto my-12 '>
    <div className='flex justify-end'>
    <Button onClick={()=>clear()} className='bg-red-500 hover:bg-red-800 cursor-pointer my-4' >
      Clear Cart Item 
    </Button>
    </div>
<div className="relative overflow-x-auto shadow-md sm:rounded-lg">
  <h1 className='text-center text-3xl font-bold text-emerald-400 my-10'>Total Cart Price :{total}</h1>
  <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" className="px-16 py-3">
          Image
        </th>
        <th scope="col" className="px-6 py-3">
          Product
        </th>
        <th scope="col" className="px-6 py-3">
          Qty
        </th>
        <th scope="col" className="px-6 py-3">
          Price
        </th>
        <th scope="col" className="px-6 py-3">
          Action
        </th>
      </tr>
    </thead>
    <tbody>

    
    {products.map((product:CartProductType)=>    
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
        <td className="p-4">
          <img className='w-16 md:w-32 max-w-full' alt='Apple Watch' src={product.product.imageCover} />
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
          {product.product.title}
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center">
            <button 
            disabled={updateDesable}
             onClick={()=>updateProduct(product.product.id,`${product.count -1}`,"-")} 
             className="disabled:bg-slate-300 disabled:p-2 disabled:rounded-2xl  disabled:text-white text-center
             inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
              <span className="sr-only">Quantity button</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h16" />
              </svg>
            </button>
            <div>
              {product.product.id===currntId?
              (loadingUpdate?(
              <i className='fas fa-spinner fa-spin'></i>

              ):(
              <span>{product.count}</span>
              )
            ):(
              <span>{product.count}</span>
            )}
            </div>
            <button
            disabled={updateDesable}
            onClick={()=>updateProduct(product.product.id,`${product.count +1}`,"+")} 
             className="disabled:bg-slate-300 disabled:p-2 disabled:rounded-2xl  disabled:text-white text-center
             inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
              <span className="sr-only">Quantity button</span>
              <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 1v16M1 9h16" />
              </svg>
            </button>
          </div>
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
          {product.price*product.count} EGP
        </td>
        <td className="px-6 py-4">
          <button disabled={removeDesiable} onClick={()=>deleteProduct(product.product.id)} className='text-red-500 font-semibold cursor-pointer'>Remove</button>
        </td>
      </tr>)}

    </tbody>
  </table>
</div>
</div>
      ):(
  <h1 className='disabled:bg-slate-900 disabled:p-2 disabled:rounded-2xl  disabled:text-white text-center text-3xl font-bold my-12 text-red-600'>No product added yet</h1>
  )}


  </>)
}
