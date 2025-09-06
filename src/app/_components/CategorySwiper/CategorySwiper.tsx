'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle';
import { Autoplay } from "swiper/modules";
import { CategoryType } from '@/types/category.type';
import  Image  from "next/image";
export default function CategorySwiper({data}:{data:CategoryType[]}) {
  console.log(data);
  
  return <>
  <div className='container w-[80%] mx-auto
  '>
    <h1 className='font-bold my-3'>Shop Popular Category</h1>
     <Swiper
      spaceBetween={0}
      slidesPerView={7}
      modules={[Autoplay]}
      autoplay={{delay:2000}}
    >
        { data.map((category:CategoryType)=>(
          <SwiperSlide key={category._id}>
         <Image 
         width={200}
         height={200}
          src={category.image} alt="test" className="w-full object-cover h-[200px]"/>
      <p className='text-center font-bold'>{category.name}</p>
      </SwiperSlide>
    ))}
      
    </Swiper>
    </div>
  </>
}
