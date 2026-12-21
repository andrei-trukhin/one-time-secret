import {cn, colorTokens, gapTokens, Text} from "@/components/atoms";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Current progress value */
    readonly currentProgress: number;

    /** Total / maximum progress value */
    readonly totalProgress: number;

    readonly currentLabel?: string;

    readonly rewriteTotalLabel?: string;

    /** Label shown instead of the total when progress reaches 100% */
    readonly onTotalLabel?: string;

    /** React 19 ref */
    ref?: React.Ref<HTMLDivElement>;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ProgressBar
({
     currentProgress,
     totalProgress,
     currentLabel,
     rewriteTotalLabel,
     onTotalLabel,
     className,
     ...props
 }: ProgressProps) {
    const safeTotal = totalProgress > 0 ? totalProgress : 1;
    const clampedCurrent = Math.max(0, Math.min(safeTotal, currentProgress));
    const percentage = (clampedCurrent / safeTotal) * 100;

    return (
        <div
            className={cn("flex flex-col gap-1 w-full", className)}
            {...props}
        >
            <Text
                className={cn(
                    "flex flex-row align-end items-center",
                    gapTokens.xs,
                )}
                weight={"bold"}
            >
                {clampedCurrent}
                <Text
                    className={cn(
                        colorTokens.neutral.labelText,
                    )}
                    size={"small"}
                >
                    {currentLabel ?? currentLabel}
                </Text>
            </Text>

            <div
                className={cn(
                    "relative h-6 rounded-full overflow-hidden",
                    "bg-primary-200",
                    "shadow-flat-primary"
                )}
                aria-valuenow={clampedCurrent}
                aria-valuemin={0}
                aria-valuemax={safeTotal}
            >
                <div
                    className={cn(
                        "h-full rounded-full transition-all duration-150",
                        colorTokens.secondary.solidBg
                    )}
                    style={{width: `${percentage}%`}}
                />
            </div>
        </div>
    );
}