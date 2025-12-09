
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Select from "./Select";

interface Option {
    code: string;
    name: string;
}

interface SelectWrapperProps {
    label: string;
    options: Option[];
    paramKey: string;
    selected?: string;
    icon?: React.ReactNode;
}

export default function SelectWrapper({
    label,
    options,
    paramKey,
    selected,
    icon
}: SelectWrapperProps) {
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleChange = (value: string) => {
        if (!mounted) return;

        const params = new URLSearchParams(window.location.search);

        if (value) {
            params.set(paramKey, value);
        } else {
            params.delete(paramKey);
        }

        // Remove parâmetros dependentes
        if (paramKey === "marca") {
            params.delete("modelo");
            params.delete("ano");
        } else if (paramKey === "modelo") {
            params.delete("ano");
        }

        // Navega sem recarregar a página
        router.push(`?${params.toString()}`, { scroll: false });
    };

    if (!mounted) {
        return (
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {icon && <span className="text-blue-400">{icon}</span>}
                        <span className="text-sm font-semibold text-gray-300">{label}</span>
                    </div>
                </div>
                <div className="w-full bg-gray-900/50 border border-gray-700/50 text-white p-4 rounded-xl animate-pulse">
                    <div className="h-6 bg-gray-800/50 rounded"></div>
                </div>
            </div>
        );
    }

    return (
        <Select
            label={label}
            options={options}
            paramKey={paramKey}
            selected={selected}
            icon={icon}
            onChange={handleChange}
        />
    );
}