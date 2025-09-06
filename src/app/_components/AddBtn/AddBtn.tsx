"use client";
import AddToCart from '@/CartActions/addToCartAction';
import { Button } from '@/components/ui/button';
import { CartContext } from '@/context/CartContex';
import React, { useContext } from 'react';
import { toast } from 'sonner';

export default function AddBtn({id}:{id:string}) {
    const {numberOfCartItems,setNumberOfCartItems}=useContext(CartContext)
    async function checkAddProduct(id:string) {
        try {
            let res =await AddToCart(id);
        console.log(res);
        if(res.status==="success"){
            toast.success("Product Adedd Successfully",{
                position:"top-center",
                duration:2000,
            });
            setNumberOfCartItems(numberOfCartItems +1)
        }
            else{
                toast.error(res.message,{
                position:"top-center",
                duration:2000,
            });

        }
        } catch (err) {
            console.log(err);
            
        }
        
        
    }
  return <>
     <Button onClick={()=>checkAddProduct(id)} className="cursor-pointer w-full">
        Add To Cart
    </Button>

  </>
}
