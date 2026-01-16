import {OneTimeSecretInput} from "@/components/OneTimeSecretInput";
import {getDictionary} from "@/lib/get-dictionary";

export default async function Home({
                                       params,
                                   }: {
    params: Promise<{ locale: string }>;
}) {
    const {locale} = await params;
    const dict = await getDictionary(locale as 'en');

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
            <main
                className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start border-x border-zinc-100 dark:border-zinc-900">

                <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left w-full mt-12">
                    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                        {dict.home.title}
                    </h1>

                    <OneTimeSecretInput dict={dict}/>
                </div>

            </main>
        </div>
    );
}
