import { cn } from "@/lib/utils";

type TxirbilLogoProps = {
  className?: string;
  compact?: boolean;
  inverted?: boolean;
};

export function TxirbilLogo({
  className,
  compact = false,
  inverted = false,
}: TxirbilLogoProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3",
        inverted ? "text-white" : "text-slate-900 dark:text-white",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="h-10 w-10 shrink-0"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          width="40"
          height="40"
          rx="4"
          fill={inverted ? "#FFFFFF" : "#0F172A"}
        />
        <path
          d="M8 12H32L27.4 17H12.6L8 12Z"
          fill="#EA580C"
        />
        <path
          d="M12.5 18H27.5L23.5 23H16.5L12.5 18Z"
          fill={inverted ? "#0F172A" : "#FFFFFF"}
        />
        <path
          d="M16.5 24H23.5L20 29L16.5 24Z"
          fill="#F97316"
        />
        <path
          d="M20 10V30"
          stroke={inverted ? "#0F172A" : "#FFFFFF"}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="leading-none">
          <span className="block text-lg font-black tracking-[0.12em]">
            TXIRBIL
          </span>
          <span
            className={cn(
              "mt-1 block font-mono text-[10px] uppercase tracking-[0.18em]",
              inverted ? "text-slate-300" : "text-slate-500",
            )}
          >
            Planta 4.0
          </span>
        </span>
      )}
    </div>
  );
}
