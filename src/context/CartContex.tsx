

"use client";
import getLoggedUserCart from '@/CartActions/getUserCart.action';
import { createContext, useState, useEffect, ReactNode ,Dispatch,SetStateAction} from 'react';

// Define the type for the cart context
interface CartContextType {
  numberOfCartItems: number;
  setNumberOfCartItems:Dispatch<SetStateAction<number>>;
}

// Create the context with the defined type
export const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartContextProviderProps {
  children: ReactNode;
}

export default function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfCartItems, setNumberOfCartItems] = useState<number>(0);

  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();
      console.log(res.numOfCartItems);
      if (res.status === "success") {
        console.log(res.data.products);
        const sum = res.data.products.reduce ((acc :number , product:{count:number})=>acc+product.count,0);
        
        setNumberOfCartItems(res.numOfCartItems);
      }
    } catch (err) {
      console.log("not logged in");
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItems, setNumberOfCartItems }}>
      {children}
    </CartContext.Provider>
  );
}