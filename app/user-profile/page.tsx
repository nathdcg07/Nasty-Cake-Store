"use client"
import TransitionPage from "@/components/transition_page"
import { AnimatePresence } from "framer-motion"
import Link from "next/link"
import React, { Children } from "react"


const Profile=()=>{
    return(        
       <> 
       <AnimatePresence/>
        <TransitionPage/>
        <div className="max-w-6xl mx-auto px-4 py-60 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gradient-to-tr from-black/60 via-black/40 to-black/20 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center shadow-xl">
                        <div className="relative">
                            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-red-500 via-red-800 to-red-950 border-4 border-white/10 flex items-center justify-center shadow-2xl">
                                <span className="text-3xl font-extrabold text-black">NC</span>
                            </div>
                            <div className="absolute -bottom-3 right-0 bg-black/50 text-cyan-50 px-3 py-1 rounded-full text-xs font-semibold border border-yellow-700">Nivel 8</div>
                        </div>

                        <h2 className="mt-5 text-2xl  font-bold text-cyan-50">Nathaly Conde</h2>
                        <p className="text-sm text-cyan-100/70 mt-1">Alto Queru Queru · Cochabamba · Bolivia</p>

                        <div className="mt-4 flex gap-3">
                            {/* <button 
                            // href="/user-profile/edit_profile"
                            className="px-3 py-1 rounded-full border border-yellow-700 bg-black/50 text-yellow-700 font-semibold shadow-sm hover:border-red-800 hover:bg-red-800 hover:text-cyan-50">Editar perfil
                            </button> */}
                            <Link href="/user-profile/edit_profile" className="px-3 py-1 rounded-full border border-yellow-700 bg-black/50 text-yellow-700 font-semibold shadow-sm hover:border-red-800 hover:bg-red-800 hover:text-cyan-50">Editar perfil</Link>
                            <button className="px-3 py-1 rounded-full border border-white/20 text-cyan-50 hover:bg-white/3">Compartir</button>
                        </div>

                        <div className="w-full mt-6 grid grid-cols-3 gap-3">
                            <div className="bg-black/30 rounded-lg py-3 px-2 text-center border border-white/10">
                                <div className="text-sm text-cyan-100/70">Donaciones</div>
                                <div className="text-lg font-semibold text-cyan-50">24</div>
                            </div>
                            <div className="bg-black/30 rounded-lg py-3 px-2 text-center border border-white/10">
                                <div className="text-sm text-cyan-100/70">Recaudado</div>
                                <div className="text-lg font-semibold text-cyan-50">BOB 3.1k</div>
                            </div>
                            <div className="bg-black/30 rounded-lg py-3 px-2 text-center border border-white/10">
                                <div className="text-sm text-cyan-100/70">Seguidores</div>
                                <div className="text-lg font-semibold text-cyan-50">3.2k</div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-gradient-to-br from-black/50 via-black/40 to-black/20 border border-white/10 rounded-2xl p-6 shadow-xl">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-2xl font-semibold text-cyan-50">Campaña: Comidas para niñ@s</h3>
                                    <p className="text-sm text-cyan-100/70 mt-1">Objetivo: alimentar a 120 familias en Cochabamba durante 3 meses</p>

                                    <div className="mt-4 w-full bg-white/5 border border-white/5 rounded-full h-3 overflow-hidden">
                                        <div className="h-3 bg-gradient-to-r from-red-950 via-red-800 to-red-700" style={{ width: "65%" }} />
                                    </div>
                                    <div className="mt-3 flex items-center justify-between text-sm text-cyan-100/70">
                                        <span className="font-semibold text-cyan-50">BOB 2,050 recaudado</span>
                                        <span>65% objetivo</span>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-3">
                                    <button className="px-4 py-2 rounded-full bg-gradient-to-br from-yellow-300 via-yellow-700 to-yellow-700 text-cyan-50 font-semibold shadow-md hover:border-cyan-50 hover:bg-gradient-to-br hover:from-amber-50 hover:via-white hover:to-cyan-50 hover:text-black">Donar</button>
                                    <button className="px-3 py-2 rounded-full border border-white/10 text-cyan-50">Ver campaña</button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-black/30 border border-white/10 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-xl font-semibold text-cyan-50">Actividad reciente</h4>
                                <span className="text-sm text-cyan-100/70">Últimos 7 días</span>
                            </div>

                            <ul className="space-y-3">
                                <li className="flex items-start gap-4 bg-gradient-to-tl from-black/40 to-black/10 border border-white/6 rounded-xl p-3">
                                    <div className="w-12 h-12 rounded-full bg-yellow-700 flex items-center justify-center text-black font-bold">MJ</div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div className="text-sm font-semibold text-cyan-50">María J. donó BOB 40</div>
                                            <div className="text-xs text-cyan-100/70">2h</div>
                                        </div>
                                        <div className="text-xs text-cyan-100/60 mt-1">Que buen trabajo, espero pueda ayudar mucho a las familias.</div>
                                    </div>
                                </li>

                                <li className="flex items-start gap-4 bg-gradient-to-tl from-black/40 to-black/10 border border-white/6 rounded-xl p-3">
                                    <div className="w-12 h-12 rounded-full bg-cyan-50 flex items-center justify-center text-black font-bold">LC</div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div className="text-sm font-semibold text-cyan-50">Luis C. donó BOB 70</div>
                                            <div className="text-xs text-cyan-100/70">1d</div>
                                        </div>
                                        <div className="text-xs text-cyan-100/60 mt-1">Apoyo continuo 🙌</div>
                                    </div>
                                </li>

                                <li className="flex items-start gap-4 bg-gradient-to-tl from-black/40 to-black/10 border border-white/6 rounded-xl p-3">
                                    <div className="w-12 h-12 rounded-full bg-red-800 flex items-center justify-center text-black font-bold">HM</div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div className="text-sm font-semibold text-cyan-50">Hanna M. donó BOB 15</div>
                                            <div className="text-xs text-cyan-100/70">3d</div>
                                        </div>
                                        <div className="text-xs text-cyan-100/60 mt-1">Pequeño aporte pero con cariño.</div>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
        </>
    )
}

export default Profile;