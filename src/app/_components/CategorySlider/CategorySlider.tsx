import gettAllGategories from '@/api/AllCategories'
import React from 'react'
import CategorySwiper from '../CategorySwiper/CategorySwiper'
import { log } from 'node:console';

export default async function CategorySlider() {
    let data=await gettAllGategories() ;
  return (
  <>
    <CategorySwiper data={data}/>
  </>
  );
}
