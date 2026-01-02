"use client";

import React from "react";
import { AnimatePresence } from "framer-motion";
import { useCart } from "@/app/cartStore/cart";

const Cart_to_order = () => {
    const { items = [] } = useCart() || {};
    return (
        
        <div className="max-w-6xl mx-auto px-4 py-54 space-x-10 flex flex-col items-center">
            
            <AnimatePresence/>
                <h1 className="font-serif font-semibold text-4xl text-cyan-50">
                    Mi <span className="font-semibold font-serif text-4xl text-yellow-800">Carrito</span>
                </h1>

                {items.length === 0 &&(
                    <p className="text-cyan-50 mt-10 text-2xl">Tu carrito está vacío... :| </p>
                )}

                <div className="w-full mt-10 space-y-4">
                    {items.map((item)=>(
                        <div
                            key={item.id}
                            className="flex items-center justify-between border border-yellow-800 rounded-2xl p-4 bg-black/40 backdrop-blur-sm"
                        >
                            <div className="flex items-center space-x-4">
                    
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-20 h-20 rounded-lg object-cover"
                                />
                                <div>
                                    <h2 className="text-xl font-semibold text-cyan-50">{item.title}</h2>
                                    <p className="text-red-800 font-bold">{item.price}</p>
                                </div>
                            </div>
                            <button
                                className="bg-red-800 text-cyan-50 rounded-lg md:px-4 py-2 hover:bg-yellow-700 transition"
                            >
                                Ordenar Ahora
                            </button>

                            <button
                                className="bg-red-800 text-cyan-50 rounded-lg px-4 py-2 hover:bg-yellow-700 transition"
                            >
                                Eliminar
                            </button>
                                        
                        </div>
                    ))}
                </div>    
        </div>
    );
}

export default Cart_to_order;