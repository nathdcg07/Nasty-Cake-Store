"use client"

import { TypeAnimation } from "react-type-animation"

const HomePage =()=>{
    return(
        <div className="z-200 grid items-center h-full p-6 py-20 md:py-0 md:grid-cols-2">
            <div className="flex flex-col justify-center max-w-md text-white">
                <h1 className="mb-20 text-2xl leading-tight text-center md:text-center md:text-4xl md:mb-40 font-serif">
                    Hola juguetones! Bienvenidos a <span className="text-secondary font-sans md:font-serif text-red-700"> Nasty Cake <br/></span>
                    <TypeAnimation
                        sequence={[
                            "Dulces prohibidos,",
                            1000,
                            "Placer permitido.",
                            1000
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        className="font-sans md:font-serif text-yellow-700"
                    />
                </h1>
                
            </div>
            <div className="max-h-max mx-auto flex  flex-col max-w-sm items-center gap-x-4 sm:py-96 -mt-8">
                    <h1 className="font-sans leading-tight text-shadow-cyan-50 justify-center">
                        Ven y disfruta de nuestros juguetes que mueren por explotar tus sentidos. Ofrecemos una variedad de chocolates y pasteles eróticos.
                        No te quedes sin el tuyo y pasa por nuestro catálogo! Y no olvides portarte mal...
                    </h1>
            </div>
        </div>
        
    );
}

export default HomePage;