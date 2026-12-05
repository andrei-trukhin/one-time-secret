import {Locale, locales} from "@/config/i18n";
import {notFound} from "next/navigation";
import {MainOneSecret} from "@/components/MainOneSecret";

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
        <main className="flex w-full">
            <div className="flex flex-col items-center w-full mx-2 md:mx-0">
                <MainOneSecret/>
            </div>
        </main>
    );
}
