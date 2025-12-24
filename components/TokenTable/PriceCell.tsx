"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface PriceCellProps {
    value: number;
    format?: (val: number) => string;
    className?: string;
    isPercent?: boolean;
}

export const PriceCell = ({ value, format, className, isPercent }: PriceCellProps) => {
    const [direction, setDirection] = useState<"up" | "down" | null>(null);
    const prevValue = useRef(value);

    useEffect(() => {
        if (value > prevValue.current) {
            setDirection("up");
        } else if (value < prevValue.current) {
            setDirection("down");
        }
        prevValue.current = value;

        const timer = setTimeout(() => {
            setDirection(null);
        }, 1000);

        return () => clearTimeout(timer);
    }, [value]);

    const displayValue = format ? format(value) : value.toFixed(2);



    let textColor = "text-zinc-300";
    if (isPercent) {
        textColor = value >= 0 ? "text-green-500" : "text-red-500";
    }

    const flashClass = direction === "up"
        ? "bg-green-500/10 text-green-400 transition-colors duration-300"
        : direction === "down"
            ? "bg-red-500/10 text-red-400 transition-colors duration-300"
            : "transition-colors duration-500";

    return (
        <div className={cn("px-1.5 py-0.5 rounded transition-all", flashClass, textColor, className)}>
            {isPercent && value > 0 ? "+" : ""}{displayValue}{isPercent ? "%" : ""}
        </div>
    );
};
