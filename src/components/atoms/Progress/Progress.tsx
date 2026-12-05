import React from "react";
import {cn} from "../utils/cn";
import {colorTokens, gapTokens} from "../tokens";
import {Text} from "../Text/Text";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
    readonly currentProgress: number;
    readonly totalProgress: number;
    readonly currentLabel?: string;
    readonly totalLabel?: string;
    readonly rewriteTotalLabel?: string;
    readonly onTotalLabel?: string;
    ref?: React.Ref<HTMLDivElement>;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
    ({currentProgress, totalProgress, totalLabel, currentLabel, rewriteTotalLabel, onTotalLabel, className, ...props}, ref) => {
        const safeTotal = totalProgress > 0 ? totalProgress : 1;
        const clampedCurrent = Math.max(0, Math.min(safeTotal, currentProgress));
        const percentage = (clampedCurrent / safeTotal) * 100;

        return (
            <div
                ref={ref}
                className={cn("flex flex-col gap-1 w-full", className)}
                {...props}
            >
                <Text
                    className={cn(
                        "flex flex-row align-end items-center",
                        gapTokens.xs
                    )}
                    size={"big"}
                    weight={"bold"}
                >
                    {clampedCurrent}
                    <Text
                        className={cn(colorTokens.neutral.labelText)}
                        size={"base"}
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
                            "h-full rounded-full transition-all duration-300",
                            colorTokens.secondary.solidBg
                        )}
                        style={{width: `${percentage}%`}}
                    />

                    <Text
                        className={cn(
                            "absolute right-2 top-1/2 -translate-y-1/2",
                            percentage < 92 ?
                                colorTokens.neutral.labelText :
                                colorTokens.primary.solidText
                        )}
                        size={"small"}
                        weight={"bold"}
                    >
                        {rewriteTotalLabel ||
                            (onTotalLabel && percentage === 100 ? onTotalLabel : `${safeTotal} ${totalLabel ?? ''}`)}
                    </Text>
                </div>
            </div>
        );
    }
);

Progress.displayName = "Progress";
