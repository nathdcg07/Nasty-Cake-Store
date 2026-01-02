"use client"

import Link from "next/link";
import { MotionTransition } from "./transition_components";
import { socialNetworks } from "@/data";

const Header=()=>{
    return(
        <MotionTransition
            position="bottom"
            className="absolute z-40 w-full px-4 top-5 md:top-10"
        >
            <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 bg-white/1  backdrop-blur-md px-10 py-9 rounded-xs shadow-lg">
                <Link href="/">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-red-700">
                        <span className="text-secondary text-cyan-50">Nasty Cake</span> Erotic Candy Shop
                    </h1>
                </Link>
                <div className="p-3 flex items-center gap-5 text-yellow-800 text-xl hover:bg-red-800 hover:text-white cursor-pointer rounded-full">
                    {socialNetworks.map(({logo,src,id})=>{
                        const isExternal= src.startsWith("http");
                        return isExternal?(
                            <a 
                                key={id}
                                href={src}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-all duration-300 hover:text-secondary"
                            >
                                {logo}
                            </a>
                        ):(
                            <Link 
                                key={id}
                                href={src}
                                className="transition-all duration-300 hover:text-secondary"
                        >
                            {logo}
                        </Link> 
                        );
                    })}
                </div>
            </header>
        </MotionTransition>
    );
}

export default Header;