"use client";

import React from "react";
import {useTranslation} from "react-i18next";
import {siBuymeacoffee} from "simple-icons";
import {cn, colorTokens, gapTokens, Text} from "@/components/atoms";

export function Footer() {
    const {t} = useTranslation();

    return (
        <footer
            className={cn(
                "w-full border-t bg-white/80 py-8 backdrop-blur-md dark:bg-black/80",
                colorTokens.neutral.divider,
            )}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className={cn("flex flex-col items-center justify-between md:flex-row", gapTokens.md)}>
                    <Text size="small" className={colorTokens.neutral.textMuted}>
                        © {new Date().getFullYear()} One-Time Secret. {t("common.footer.builtBy")}
                    </Text>
                    <div className={cn("flex items-center", gapTokens.xl)}>
                        <a
                            href="https://buymeacoffee.com/andreitrukhin"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                                "flex items-center transition-colors hover:text-[#FFDD00] hover:dark:text-[#FFDD00]",
                                gapTokens.sm,
                                colorTokens.neutral.textMuted,
                            )}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="h-5 w-5 fill-current"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                focusable="false"
                            >
                                <path d={siBuymeacoffee.path}/>
                            </svg>
                            <Text as="span" size="small" weight="bold">
                                {t("common.footer.buyMeCoffee")}
                            </Text>
                        </a>
                    </div>
                </div>
                <Text size="small" className={colorTokens.neutral.textMuted}>
                    v{process.env.NEXT_PUBLIC_APP_VERSION || "-dev"}
                </Text>
            </div>
        </footer>
    );
}
