import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
  size?: "sm" | "md";
}

export function ProgressBar({
  value,
  max = 100,
  className,
  showLabel = false,
  size = "md",
}: ProgressBarProps) {
  const percentage = Math.min(Math.round((value / max) * 100), 100);

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn("w-full rounded-full bg-surface-800 overflow-hidden", {
          "h-1.5": size === "sm",
          "h-2.5": size === "md",
        })}
      >
        <div
          className={cn("rounded-full transition-all duration-500 ease-out", {
            "bg-claw-500": percentage < 100,
            "bg-green-500": percentage === 100,
          })}
          style={{ width: `${percentage}%`, height: "100%" }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-xs text-surface-500">{percentage}% complete</p>
      )}
    </div>
  );
}
