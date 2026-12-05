"use client";

import {blockSpacing, cn, gapTokens} from "@/components/atoms";
import {Main} from "@/components/Main";
import {Title} from "@/components/Title";
import {OneTimeSecretInput} from "@/components/OneTimeSecretInput";

export function MainOneSecret() {
    return (
        <Main>
            <div className={cn(
                "flex flex-col",
                gapTokens.xs,
                blockSpacing.sm,
                'mb-15'
            )}>
                <Title/>
            </div>

            <OneTimeSecretInput/>
        </Main>
    );
}
