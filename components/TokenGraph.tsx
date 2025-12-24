"use client";

import React, { useMemo } from "react";
import {
    LineChart,
    Line,
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

interface TokenGraphProps {
    data: number[];
    type?: "sparkline" | "detail";
    color?: string;
    className?: string;
    height?: number;
}

export const TokenGraph: React.FC<TokenGraphProps> = ({
    data,
    type = "sparkline",
    color,
    className,
    height,
}) => {
    const trendColor = useMemo(() => {
        if (color) return color;
        if (data.length < 2) return "#71717a";
        const start = data[0];
        const end = data[data.length - 1];
        return end >= start ? "#22c55e" : "#ef4444";
    }, [data, color]);

    const chartData = useMemo(() => {
        return data.map((val, i) => ({ i, val }));
    }, [data]);

    if (type === "sparkline") {
        return (
            <div className={className} style={{ width: "100%", height: height || 40 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <Line
                            type="monotone"
                            dataKey="val"
                            stroke={trendColor}
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className={className} style={{ width: "100%", height: height || 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span className="text-zinc-500 text-sm">No price history available</span>
            </div>
        );
    }

    return (
        <div className={className} style={{ width: "100%", height: height || 300 }}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={trendColor} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={trendColor} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis
                        dataKey="i"
                        hide
                    />
                    <YAxis
                        hide={false}
                        domain={['dataMin', 'dataMax']}
                        orientation="right"
                        tick={{ fill: "#71717a", fontSize: 12 }}
                        tickFormatter={(val) => {
                            if (val === 0) return "0";
                            if (val < 0.01) return val.toExponential(2);
                            if (val < 1) return val.toFixed(4);
                            return val.toLocaleString();
                        }}
                        axisLine={false}
                        tickLine={false}
                        width={60}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#18181b",
                            borderColor: "#27272a",
                            color: "#e4e4e7",
                        }}
                        itemStyle={{ color: trendColor }}
                        labelStyle={{ display: "none" }}
                        formatter={(value: any) => [
                            typeof value === 'number'
                                ? (value < 0.01 ? value.toExponential(4) : value.toLocaleString(undefined, { maximumFractionDigits: 4 }))
                                : value,
                            "Price"
                        ]}
                    />
                    <Area
                        type="monotone"
                        dataKey="val"
                        stroke={trendColor}
                        fillOpacity={1}
                        fill="url(#colorVal)"
                        strokeWidth={2}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};
