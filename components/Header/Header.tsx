"use client";

import { FaCar, FaShieldAlt, FaSyncAlt } from "react-icons/fa";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
    const [time, setTime] = useState<string>("--:--");
    const [lastUpdate, setLastUpdate] = useState<string>("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            const lastUpdateString = now.toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit'
            });

            setTime(timeString);
            setLastUpdate(lastUpdateString);
        };

        updateTime();

        const intervalId = setInterval(updateTime, 1000);

        return () => clearInterval(intervalId);
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return "Bom dia!";
        if (hour >= 12 && hour < 18) return "Boa tarde!";
        return "Boa noite!";
    };

    return (
        <header className="w-full bg-gradient-to-b from-gray-900 to-gray-950 shadow-xl border-b border-gray-800/70 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Main Logo Area */}
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 p-3.5 rounded-xl border border-gray-700/50 shadow-2xl group-hover:border-blue-500/50 transition-colors">
                                <FaCar size={26} className="text-blue-400" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-3">
                                <h1 className="text-2xl font-bold text-white tracking-tight">
                                    FIPE <span className="text-blue-400">Consult</span>
                                </h1>
                                <span className="px-2.5 py-0.5 bg-gradient-to-r from-blue-900/40 to-cyan-900/40 text-blue-300 text-xs font-semibold rounded-full border border-blue-700/30 backdrop-blur-sm">
                                    v2.0
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <span className="flex items-center gap-1.5 text-gray-400">
                                    <FaShieldAlt className="text-yellow-500" size={12} />
                                    Seguro & Confiável
                                </span>
                                <span className="text-xs text-blue-400 font-medium animate-pulse">
                                    {getGreeting()}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Info Cards */}
                    <div className="flex flex-wrap gap-5">
                        <div className="flex-1 min-w-[180px] bg-gray-900/60 backdrop-blur-sm rounded-xl p-5 border border-gray-800/50 hover:border-blue-900/50 transition-colors group">
                            <div className="flex items-center justify-between mb-1">
                                <div className="text-xs text-gray-400">Horário Atual</div>
                                <div className="flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                    <span className="text-[10px] text-green-400">AO VIVO</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="text-lg font-mono text-white font-bold tracking-wider">
                                    {time}
                                </div>
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-spin"></div>
                                </div>
                            </div>
                            {/* <div className="text-[10px] text-gray-500 mt-1">
                                Atualizado às {lastUpdate}
                            </div> */}
                        </div>

                        {/* Card de Status */}
                        <div className="flex-1 min-w-[180px] bg-gradient-to-r from-blue-900/20 to-cyan-900/20 backdrop-blur-sm rounded-xl p-3 border border-blue-800/30">
                            <div className="text-xs text-blue-300 mb-1">Status do sistema</div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 animate-pulse"></div>
                                <span className="text-white font-medium">Operacional</span>
                            </div>
                            <div className="text-[10px] text-blue-400/70 mt-1">
                                Sistema 100% online
                            </div>
                        </div>

                        {/* Botão Nova Busca */}
                        <Link
                            href={"/"}
                            className="flex cursor-pointer items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-1 active:translate-y-0 min-w-[140px] group"
                        >
                            <FaSyncAlt className="group-hover:rotate-180 transition-transform duration-500" />
                            <span className="text-sm font-medium">Nova Busca</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Decorative Gradient Line */}
            <div className="h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>

            {/* Indicador de atualização em tempo real (opcional) */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5">
                <div className="h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-[pulse_2s_ease-in-out_infinite]"></div>
            </div>
        </header>
    );
}