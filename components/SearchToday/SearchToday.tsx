'use client';

import { FaDollarSign } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function SearchToday() {
    const [count, setCount] = useState<number | null>(null);

    useEffect(() => {
   
        const randomCount = Math.floor(Math.random() * 100) + 50;
        setCount(randomCount);
    }, []);


    if (count === null) {
        return (
            <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl p-4 border border-gray-800/50">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm">Consultas Hoje</p>
                        <div className="h-8 w-20 bg-gray-800/50 rounded animate-pulse mt-1"></div>
                    </div>
                    <div className="p-2 bg-purple-900/30 rounded-lg">
                        <FaDollarSign className="text-purple-400" size={20} />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl p-4 border border-gray-800/50">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-400 text-sm">Consultas Hoje</p>
                    <p className="text-2xl font-bold text-white">+{count}</p>
                </div>
                <div className="p-2 bg-purple-900/30 rounded-lg">
                    <FaDollarSign className="text-purple-400" size={20} />
                </div>
            </div>
        </div>
    );
}