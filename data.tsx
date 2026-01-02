import {ShoppingCart, Store,HomeIcon, UserRound, Instagram,Facebook, Rss, Crop, Pencil, Rocket, Speech} from "lucide-react";
import { title } from "process";

export const socialNetworks = [
    {
        id: 1,
        logo: <Instagram size={30} strokeWidth={1} />,
        src: "https://www.instagram.com/nastycakebo/",
    },
];

export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/user-profile",
    },
    {
        id: 3,
        title: "Store",
        icon: <Store size={25} color="#fff" strokeWidth={1} />,
        link: "/catalog",
    },
    {
        id: 4,
        title: "Shopping Cart",
        icon: <ShoppingCart size={25} color="#fff" strokeWidth={1} />,
        link: "/cartStore",
    },
];

export const catalogPage=[
    {
        id:1,
        title: "Dickie chicks",
        img:"/item1.jpg",
        price: "30 BOB",
        description: "Paletas de chocolate rellenas de glaceado apetitoso, disponible en 2 sabores. La caja contiene 20 unidades",
    },
    {
        id:2,
        title: "Sweet Missionary",
        img:"/item2.jpg",
        price: "30 BOB",
        description: "Bombones rellenos de glaceado que explota en tu boca, disponible en 2 sabores. La caja contiene 20 unidades",
    },
    {
        id:3,
        title: "Butty bombs",
        img:"/item3.jpg",
        price:"25 BOB",
        description:"Bombones pequeños rellenos de glaceado que explota en tu boca, disponible en 2 sabores. La caja contiene 20 unidades"
    },
];