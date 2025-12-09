"use client";

import { useState, useRef, useMemo, useEffect } from "react";
import { FaChevronDown, FaSearch, FaCheck } from "react-icons/fa";
import { FiX } from "react-icons/fi";

interface Option {
    code: string;
    name: string;
}

interface SelectProps {
    label: string;
    options: Option[];
    paramKey: string;
    selected?: string;
    icon?: React.ReactNode;
    onChange?: (value: string) => void;
}

export default function Select({
    label,
    options = [],
    paramKey,
    selected,
    icon,
    onChange
}: SelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedOption = useMemo(() =>
        options?.find(opt => opt.code === selected),
        [selected, options]
    );

    const filteredOptions = useMemo(() => {
        if (!searchTerm.trim()) return options || [];
        const term = searchTerm.toLowerCase();
        return (options || []).filter(option =>
            option.name.toLowerCase().includes(term)
        );
    }, [options, searchTerm]);

    const handleUpdate = (value: string) => {
        if (onChange) {
            onChange(value);
        }
        setIsOpen(false);
        setSearchTerm("");
    };

    // Fechar dropdown ao clicar fora
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node) &&
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <div className="relative space-y-3" ref={containerRef}>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {icon && <span className="text-blue-400">{icon}</span>}
                    <span className="text-sm font-semibold text-gray-300">{label}</span>
                </div>
                {selected && (
                    <button
                        onClick={() => handleUpdate("")}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                        <FiX />
                    </button>
                )}
            </div>

            <div className="relative">
                <button
                    className="w-full bg-gray-900/50 border border-gray-700/50 text-white p-4 rounded-xl flex items-center justify-between hover:border-gray-600 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                    type="button"
                >
                    <div className="flex items-center gap-3">
                        {selectedOption ? (
                            <>
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold">
                                        {selectedOption.name.charAt(0)}
                                    </span>
                                </div>
                                <div className="text-left">
                                    <div className="font-medium">{selectedOption.name}</div>
                                    <div className="text-xs text-gray-400">Código: {selectedOption.code}</div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center cursor-pointer">
                                    <FaSearch className="text-gray-400" />
                                </div>
                                <span className="text-gray-400 cursor-pointer">Selecione...</span>
                            </>
                        )}
                    </div>
                    <FaChevronDown className={`text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                    <div 
                        ref={dropdownRef}
                        className="fixed z-[9999] bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden"
                        style={{
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: containerRef.current?.offsetWidth || 400,
                            maxHeight: '80vh'
                        }}
                    >
                        <div className="p-3 border-b border-gray-800 bg-gray-900">
                            <div className="relative">
                                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    className="w-full bg-gray-800 border border-gray-700 text-white pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    placeholder="Buscar..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    autoFocus
                                />
                            </div>
                        </div>

                        <div className="overflow-y-auto max-h-[60vh]">
                            {filteredOptions.length > 0 ? (
                                <div className="py-1">
                                    {filteredOptions.map((option, index) => (
                                        <button
                                            key={option.code ? `option-${option.code}` : `option-${index}`}
                                            className={`w-full cursor-pointer px-4 py-3 text-left flex items-center justify-between hover:bg-gray-800/50 transition-colors border-b border-gray-800/30 last:border-b-0 ${selected === option.code ? "bg-blue-900/30" : ""
                                                }`}
                                            onClick={() => handleUpdate(option.code)}
                                            type="button"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded bg-gray-800 flex items-center justify-center shrink-0">
                                                    <span className="text-sm text-gray-300">
                                                        {option.name.charAt(0)}
                                                    </span>
                                                </div>
                                                <div className="text-left">
                                                    <div className="font-extralight text-white truncate">{option.name}</div>
                                                    <div className="text-xs text-gray-400">
                                                        Código: {option.code}
                                                    </div>
                                                </div>
                                            </div>
                                            {selected === option.code && (
                                                <FaCheck className="text-green-400 shrink-0" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-8 text-center">
                                    <div className="text-gray-400 mb-2">Nenhum resultado encontrado</div>
                                    <div className="text-xs text-gray-500">Tente buscar com outros termos</div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}