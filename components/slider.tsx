"use client"

import { Swiper,SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { catalogPage } from "@/data";

const SliderServices=()=>{
    return(
        <Swiper 
            breakpoints={{
                320:{
                    slidesPerView:1,
                    spaceBetween: 15
                }, 
                768: {
                    slidesPerView: 2,
                    spaceBetween: 15
                },
                1024:{
                    slidesPerView: 3,
                    spaceBetween: 15
                }
            }}
            freeMode={true}
            pagination={{
                clickable: true
            }}
            modules={[Pagination]}
            className="h[400px] md:h[380px] w[410px] md:w[800px]"
        >
            {catalogPage.map((item, index)=>(
                <SwiperSlide key={index}>
                    <div className="flex px-16 py-28 h-auto gap-6">
                        <div className="mb-4 text-4xl text-red-800">{item.title}</div>
                        <div>
                            <h1>{item.img}</h1>
                            <h2>{item.price}</h2>
                            <p>{item.description}</p>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}


export default SliderServices;