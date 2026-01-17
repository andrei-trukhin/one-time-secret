import {OneTimeSecretInput} from "@/components/OneTimeSecretInput";

export default async function Home() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black sm:p-8">
            <main
                className="flex min-h-screen w-full max-w-3xl flex-col items-center py-12 px-4 sm:py-32 sm:px-16 bg-white dark:bg-black sm:items-start border-x border-zinc-100 dark:border-zinc-900">

                <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left w-full mt-8 sm:mt-12">
                    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                        One-Time Secret
                    </h1>

                    <OneTimeSecretInput />
                </div>

            </main>
        </div>
    );
}
