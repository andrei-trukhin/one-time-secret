"use client";

import React from "react";
import {useTranslation} from "react-i18next";
import {siBuymeacoffee} from "simple-icons";

export function Footer() {
    const {t} = useTranslation();

    return (
        <footer
            className="w-full border-t border-zinc-100 bg-white/80 py-8 backdrop-blur-md dark:border-zinc-900 dark:bg-black/80">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        © {new Date().getFullYear()} One-Time Secret. {t("common.footer.builtBy")}
                    </p>
                    <div className="flex items-center gap-6">
                        <a
                            href="https://buymeacoffee.com/andreitrukhin"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-[#FFDD00] dark:text-zinc-400 dark:hover:text-[#FFDD00]"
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
                            <span>{t("common.footer.buyMeCoffee")}</span>
                        </a>
                    </div>
                </div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">
                    <span>
                            v{process.env.NEXT_PUBLIC_APP_VERSION || "-dev"}
                        </span>
                </div>
            </div>
        </footer>
    );
}
