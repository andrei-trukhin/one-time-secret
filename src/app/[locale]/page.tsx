import {OneTimeSecretInput} from "@/components/OneTimeSecretInput";
import {Header} from "@/components/Header";
import {Subheader} from "@/components/Subheader";
import {locales} from "@/config/i18n";

export async function generateStaticParams() {
    return locales.map((locale) => ({ locale }))
}

export default async function Home() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black sm:p-8">
            <main
                className="flex min-h-screen w-full max-w-3xl flex-col items-center py-12 px-4 sm:py-32 sm:px-16 bg-white dark:bg-black border-x border-zinc-100 dark:border-zinc-900">

                <div className="flex flex-col items-center gap-8 text-center w-full mt-8 sm:mt-12">
                    <div className="flex flex-col gap-2 items-center">
                        <Header />
                        <Subheader />
                    </div>

                    <OneTimeSecretInput />
                </div>

            </main>
        </div>
    );
}
