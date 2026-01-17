import SecretDisplay from "@/components/SecretDisplay";

export default async function Page() {
    return (
        <div className="flex min-h-[calc(100vh-64px)] justify-center bg-zinc-50 font-sans dark:bg-black sm:p-8">
            <main
                className="flex min-h-[calc(100vh-64px)] w-full max-w-3xl flex-col items-center py-2 px-4 sm:py-4 sm:px-16 bg-white dark:bg-black sm:items-start border-x border-zinc-100 dark:border-zinc-900">

                <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left w-full mt-1 sm:mt-2">
                    <SecretDisplay />
                </div>

            </main>
        </div>
    );
}
