"use client"

import SliderServices from "../../components/slider_services";
import TransitionPage from "../../components/transition_page";
import Image from "next/image";
import { useCart } from "@/app/cartStore/cart";
import CustomToast from "@/components/CustomToast";
import { catalogPage } from "@/data";
import { Link } from "lucide-react";

export default function CatalogPage(){
    const addToCart= useCart((state)=> state.addToCart)
        return(
            <>
            <TransitionPage/>
        <div className="max-w-6xl mx-auto px-6 py-54 space-y-10">
            <h1 className="text-4xl font-semibold font-serif text-center mb-10 text-cyan-50">Nuestro <span className="font-semibold font-serif text-4xl text-yellow-800">Catálogo</span> </h1>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {catalogPage.map((item)=>(
                <div key={item.id} 
                    className="flex flex-col justify-between h-full border border-yellow-800
                                rounded-2xl  p-5 shadow-md bg-black/40 backdrop-blur-sm 
                                hover:shadow-red-900/50 hover:scale-[1.02] transition-all duration-300">
                    <div className="w-full rounded-xl overflow-hidden">
                    <Image
                        src={item.img}
                        alt={item.title}
                        width={350}
                        height={450}
                        className="w-full h-60 md:h-64 object-cover"
                    />
                    </div>
                    <div className="mt-5 space-y-2">
                    <h2 className="text-2xl font-normal mt-3 text-center">{item.title}</h2>
                    <p className="text-red-800 text-xl font-bold text-center">{item.price}</p>
                    <p className="text-cyan-50 text-20 mt-3 font-sans font-light text-center">{item.description}</p>
                    </div>
                    <button
                        onClick={()=>addToCart(item)}
                        className="mx-auto md:w-full mt-5 bg-red-800 text-cyan-50 rounded-lg py-2 hover:bg-yellow-700 transition"
                    >
                        Añadir al carrito
                    </button>
                </div>
            ))}
            <CustomToast/>
            </div>

            </div>
            <SliderServices/>
            </>
        )
}
