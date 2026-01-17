import {OneTimeSecretInput} from "@/components/OneTimeSecretInput";
import {Title} from "@/components/Title";
import {Subtitle} from "@/components/Subtitle";
import {Locale, locales} from "@/config/i18n";
import {notFound} from "next/navigation";

export async function generateStaticParams() {
    return locales.map((locale) => ({ locale }))
}

export default async function Home({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (!locales.includes(locale as Locale)) {
        notFound();
    }
    return (
        <div className="flex min-h-[calc(100vh-64px)] justify-center bg-zinc-50 font-sans dark:bg-black sm:p-8">
            <main
                className="flex min-h-[calc(100vh-64px)] w-full max-w-3xl flex-col items-center py-2 px-4 sm:py-4 sm:px-16 bg-white dark:bg-black border-x border-zinc-100 dark:border-zinc-900">

                <div className="flex flex-col items-center gap-8 text-center w-full mt-1 sm:mt-2">
                    <div className="flex flex-col gap-2 items-center">
                        <Title />
                        <Subtitle />
                    </div>

                    <OneTimeSecretInput />
                </div>

            </main>
        </div>
    );
}
