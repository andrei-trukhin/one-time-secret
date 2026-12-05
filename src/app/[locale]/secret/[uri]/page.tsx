import {Locale, locales} from "@/config/i18n";
import {notFound} from "next/navigation";
import {MainOneSecretRetrieve} from "@/components/MainOneSecretRetrieve";

export default async function Page({
    params,
}: {
    params: Promise<{ locale: string; uri: string }>;
}) {
    const { locale } = await params;
    if (!locales.includes(locale as Locale)) {
        notFound();
    }
    return (
        <main className="flex w-full">
            <div className="flex flex-col items-center w-full mx-2 md:mx-0">
                <MainOneSecretRetrieve/>
            </div>
        </main>
    );
}
