"use client"

import React from "react";
import { AnimatePresence } from "framer-motion";
import TransitionPage from "@/components/transition_page";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

const Edit_profile = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = React.useState(false);
    const [paymentMethod, setPaymentMethod] = React.useState("Tarjeta de crédito");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("¡Perfil actualizado con éxito!");
        router.push("/user-profile");
    };

    return (
        <> 
            <AnimatePresence />
            <TransitionPage />
            <div className="max-w-6xl mx-auto px-4 py-60 grid grid-cols-1 md:grid-cols-1 gap-5">
                <h1 className="text-3xl font-bold text-cyan-50 mb-8">Editar Perfil</h1>
                <div className="bg-transparent p-6 rounded-lg shadow-md">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                            <input type="text" className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-700" defaultValue="Nathaly Conde" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
                            <input type="text" className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-700" defaultValue="Alto Queru Queru · Cochabamba · Bolivia" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Biografía</label>
                            <textarea className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-700" rows={4} defaultValue="Apasionada por ayudar a mi comunidad a través de la recaudación de fondos y donaciones." />         

                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
                            <input type="email" className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-700" defaultValue="nathaly@conde.com" /> 
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                            <input type={showPassword ? "text" : "password"} className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-700" defaultValue="abc123" /> 
                            <button type="button" className="mt-2 text-sm text-red-700 hover:underline" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <EyeOff className="inline-block mr-1" /> : <Eye className="inline-block mr-1" />}
                            </button>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Telefóno</label>
                            <input type="text" className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-700" defaultValue="+591 71234567" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Método de pago</label>
                            <select className="w-full bg-black border text-cyan-50 border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-red-700" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                                <option value="Tarjeta de crédito">Tarjeta de crédito</option>
                                <option value="Tarjeta de débito">Tarjeta de débito</option>
                                <option value="Meru">Meru</option>
                            </select>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <input
                            type="text"
                            placeholder="Número de tarjeta"
                            className="bg-black border border-red-800 rounded-md p-2 text-cyan-50"
                            />
                            <input
                            type="text"
                            placeholder="CVV"
                            className="bg-black border border-red-800 rounded-md p-2 text-cyan-50"
                            />
                            <input
                            type="text"
                            placeholder="Fecha de expiración (MM/AA)"
                            className="bg-black border border-red-800 rounded-md p-2 text-cyan-50"
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <button type="submit" className="bg-red-800 text-cyan-50 px-4 py-2 rounded-md hover:bg-yellow-700 transition">Guardar Cambios</button>      

                    
                </div>
                </form>
            </div>
        </div>
        </>
    );
}

export default Edit_profile;