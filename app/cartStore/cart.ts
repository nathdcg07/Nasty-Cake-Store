import { number } from "framer-motion";
import { button } from "framer-motion/client";
import { create } from "zustand";

interface CartItem{
    id: number
    title: string
    img: string
    price: string
}

interface CartStore{
    items: CartItem[]
    addToCart: (item: CartItem)=> void
    toastMessage:string | null
    setToast: (message:string | null)=>void
}

export const useCart = create<CartStore>((set)=>({
    items:[],
    toastMessage: null,
    addToCart:(item)=>
        set((state)=>({
            items: [...state.items, item],
            toastMessage: `${item.title} Añadido al carrito! 🛒`,
        })),
    setToast: (message)=>set({ toastMessage: message}),

    removeFromCart:(id: number)=>
        set((state)=>({
            items: state.items.filter((item)=> item.id !== id),
            
        })),
    clearCart:()=>
        set(()=>({
            items:[],
        })),
        
}))