"use client";

import {ReactNode} from "react";
import {blockSpacing, Card, CardContent, cn} from "@/components/atoms";

export function Main({children}: {children: ReactNode}) {
    return (
        <Card className={cn(
            blockSpacing.md,
            "w-full lg:w-1/2 md:w-3/4",
            'mx-4'
        )}>
            <CardContent className={cn(
                "w-full",
                "items-center"
            )}>
              {children}
            </CardContent>
        </Card>
    );
}
