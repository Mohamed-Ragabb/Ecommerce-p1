import React from 'react'
import MainSlider from './_components/MainSlider/MainSlider'
import CategorySlider from './_components/CategorySlider/CategorySlider'
import AllProducts from './_components/AllProducts/AllProducts'

export default function Home() {
  return (
    <div>
      <MainSlider/>
      <CategorySlider/>
      <AllProducts/>
    </div>
  )
}
