import {Input} from "@/components/Input";
import {TabSlider} from "@/components/TabSlider";
import {getDictionary} from "@/lib/get-dictionary";

export default async function Home({
                                       params,
                                   }: {
    params: Promise<{ locale: string }>;
}) {
    const {locale} = await params;
    const dict = await getDictionary(locale as 'en');

    const tabs = [
        {
            id: "share",
            label: dict.home.tabs.share,
            content: (
                <div className="w-full max-w-sm space-y-4">
                    <Input
                        id="secret"
                        label={dict.home.share.secretLabel}
                        placeholder={dict.home.share.secretPlaceholder}
                        type="text"
                        helperText={dict.home.share.secretHelper}
                    />
                    <Input
                        id="passphrase"
                        label={dict.home.share.passphraseLabel}
                        placeholder={dict.home.share.passphrasePlaceholder}
                        type="password"
                    />
                    <button
                        className="w-full h-10 bg-black dark:bg-white text-white dark:text-black rounded-md font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                        {dict.home.share.generateButton}
                    </button>
                </div>
            ),
        },
        {
            id: "settings",
            label: dict.home.tabs.settings,
            content: (
                <div className="w-full max-w-sm space-y-4">
                    <Input
                        id="email"
                        label={dict.home.settings.emailLabel}
                        placeholder={dict.home.settings.emailPlaceholder}
                        type="email"
                        helperText={dict.home.settings.emailHelper}
                    />
                    <div className="flex items-center gap-2">
                        <input type="checkbox" id="burn" className="w-4 h-4"/>
                        <label htmlFor="burn" className="text-sm text-zinc-600 dark:text-zinc-400">
                            {dict.home.settings.burnLabel}
                        </label>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
            <main
                className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start border-x border-zinc-100 dark:border-zinc-900">

                <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left w-full mt-12">
                    <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                        {dict.home.title}
                    </h1>

                    <TabSlider tabs={tabs} className="max-w-md"/>
                </div>

            </main>
        </div>
    );
}
