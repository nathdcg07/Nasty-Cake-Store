"use client"

import Link from "next/link";
import { MotionTransition } from "./transition_components";
import { usePathname } from "next/navigation";
import {itemsNavbar } from "@/data";

const Navbar=()=>{
    const router = usePathname();
    return(
        <MotionTransition
            position="right"
            className="fixed z-40 top-60 left-0.5 px-2 py-2 items-center justify-center -w-0.5 h-0.5 bottom-10"
        >
            <nav>
                <div className="inset-0 justify-center py-2 rounded-3xl bg-white/1 backdrop-blur-md shadow-lg shadow-white/1 border border-white/10">
                    {itemsNavbar.map((item)=>{
                        const isActive = router===item.link;
                        return(
                            <div
                                key={item.id}
                                className={`p-3 rounded-full transition-all duration-200 cursor-pointer
                                    ${isActive ? "bg-red-800 text-black shadow-md shadow-secondary/40":"hover:bg-red-800 text-white/80 hover:text-white"}`}
                            >
                                <Link href={item.link}>{item.icon}</Link>
                            </div>
                        );
                    })}
                </div>
            </nav>
        </MotionTransition>
    )
};

export default Navbar;