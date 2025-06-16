// import React from 'react'
// import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import '../index.css';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';


function Slider() {
  return (
    <div className='flex'>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className='flex justify-center items-center bg-[#343A40]'>  
            <img
            src="/img/camera.jpg"
            alt="Camera"
            className="rounded-full w-[220px] h-[200px]  object-cover"
          /></div>
        </SwiperSlide>

        <div className='bg-[#343A40] w-full h-[300px]'><SwiperSlide><img src="/img/mouse.jpg" alt="" className='w-[100px] h-[200px]' /></SwiperSlide></div>
        <SwiperSlide><img src="/img/phone.jpg" alt="" className='w-[1000px] h-[200px]' /></SwiperSlide>
      </Swiper>
    </div>
  )
}

export default Slider