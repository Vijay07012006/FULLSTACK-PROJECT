import React from 'react'
// import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import img1 from '../assets/Images/ISPL.png'
import img2 from '../assets/Images/MassJatharva.jpeg'
import img3 from '../assets/Images/Nagin.png'
import img4 from '../assets/Images/nikitaBoy.jpg'
const HeroSlider = () => {
    return (
        <>
            <div className="row">
                <div className="row my-2"><span className='text-white fw-bold fs-5'>Latest Release</span></div>
                <Swiper
                    // install Swiper modules
                    modules={[Navigation, Pagination, Scrollbar, A11y]}
                    spaceBetween={0}
                    slidesPerView={3}
                    navigation
                    pagination={{ clickable: true }}
                    scrollbar={{ draggable: true }}
                    onSwiper={(swiper) => console.log(swiper)}
                    onSlideChange={() => console.log('slide change')}
                >
                    <SwiperSlide>
                        <img src={img1} className='img-fluid rounded-2' alt=""  />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img2} className='img-fluid rounded-2' alt="" />
                    </SwiperSlide>
                    <SwiperSlide>Slide 3</SwiperSlide>
                    <SwiperSlide>Slide 4</SwiperSlide>
                </Swiper>
            </div>
        </>
    )
}

export default HeroSlider