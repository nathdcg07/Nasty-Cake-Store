"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useCart } from "@/app/cartStore/cart"
import { useEffect } from "react"

export default function CustomToast(){
    const { toastMessage, setToast } = useCart()

    useEffect(()=>{
        if (toastMessage){
            const timer = setTimeout(()=>setToast(null), 500)
            return () => clearTimeout (timer)
        }
    }, [toastMessage, setToast])

    return(
        <AnimatePresence>
            {toastMessage &&(
               <motion.div
                initial={{opacity:0, y:50}}
                animate={{opacity:1, y:0}}
                exit={{opacity: 0, y:30}}
                transition={{duration:0.3}}
                className="fixed bottom-6 right-6 z-50 bg-red-800 backdrop-blur-xl border text-cyan-50 shadow-lg rounded-xl px-6 py-3 font-medium text-sm md:text-base"
               >
                  ❤️  {toastMessage}
                </motion.div> 
            )}
        </AnimatePresence>
    )
}