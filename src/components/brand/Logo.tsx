import { cn } from "@/lib/utils";

interface LogoProps {
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    withWordmark?: boolean;
    className?: string;
    withTile?: boolean;
}

export default function Logo({
    size = "sm",
    withWordmark = true,
    className,
    withTile = false,
}: LogoProps) {
    const sizeMap = {
        xs: 18,
        sm: 28,
        md: 36,
        lg: 48,
        xl: 64,
    };
    const px = sizeMap[size];
    const stroke = Math.max(1.25, px * 0.045);
    const dotR = Math.max(0.8, px * 0.045);

    const mark = (
        <svg
            width={px}
            height={px}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Meridian"
            className="shrink-0"
        >
            <path
                d="M16 2.5 C 23 9, 28 13, 28 16 C 28 19, 23 23, 16 29.5 C 9 23, 4 19, 4 16 C 4 13, 9 9, 16 2.5 Z"
                fill="currentColor"
            />
            <path
                d="M16 9 C 20 12, 22 14, 22 16 C 22 18, 20 20, 16 23 C 12 20, 10 18, 10 16 C 10 14, 12 12, 16 9 Z"
                fill="#FFFFFF"
                fillOpacity="0.92"
            />
            <circle cx="16" cy="16" r={dotR + 0.6} fill="currentColor" />
            <circle
                cx="16"
                cy="16"
                r="3.2"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.55"
                strokeWidth={stroke * 0.55}
            />
        </svg>
    );

    return (
        <span
            className={cn(
                "inline-flex items-center",
                withWordmark ? "gap-2.5" : "",
                className
            )}
        >
            {withTile ? (
                <span
                    className={cn(
                        "inline-flex items-center justify-center rounded-xl shadow-md",
                        "bg-gradient-to-b from-[#06B6D4] via-[#0A1929] to-[#0A1929]",
                        size === "xs" && "h-7 w-7",
                        size === "sm" && "h-8.5 w-8.5",
                        size === "md" && "h-10 w-10",
                        size === "lg" && "h-12 w-12",
                        size === "xl" && "h-16 w-16"
                    )}
                >
                    <span className="text-white [&_path]:!fill-white [&_circle]:!fill-white">
                        {mark}
                    </span>
                </span>
            ) : (
                <span className="text-[#0A1929]">{mark}</span>
            )}
            {withWordmark && (
                <span
                    className={cn(
                        "font-bold tracking-tight font-display text-[#0A1929]",
                        size === "xs" && "text-[12px]",
                        size === "sm" && "text-[14px]",
                        size === "md" && "text-[16px]",
                        size === "lg" && "text-[20px]",
                        size === "xl" && "text-[24px]"
                    )}
                >
                    Meridian
                </span>
            )}
        </span>
    );
}
