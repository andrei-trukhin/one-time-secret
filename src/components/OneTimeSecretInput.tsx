"use client";

import { TabSlider } from "@/components/TabSlider";
import { ShareSecretTab } from "@/components/ShareSecretTab";
import { SettingsTab } from "@/components/SettingsTab";
import { GeneratedUrl } from "@/components/GeneratedUrl";
import { SecretSettings } from "@/types/settings";
import { SecretData } from "@/types/secret";
import React, { useState } from "react";
import { useCrypto } from "@/app/_hooks/useCrypto";
import { useExpiration } from "@/app/_hooks/useExpiration";
import { apiService } from "@/lib/http.service";
import { useTranslation } from "react-i18next";

export const OneTimeSecretInput: React.FC = () => {
  const { t } = useTranslation();
  const { encrypt, generateUriPart, generateRandomKey } = useCrypto();
  const { calculateExpirationDate } = useExpiration();
  const [settings, setSettings] = useState<SecretSettings>({
    burnAfterReading: true,
    expiration: '1d',
  });
  const [secretData, setSecretData] = useState<SecretData>({
    secret: "",
  });
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isButtonDisabled = () => {
    return isLoading ||
        (typeof secretData.secret === 'string' && !secretData.secret.trim()) ||
        (typeof secretData.secret !== 'string' && Object.keys(secretData.secret).length === 0) ||
        (!settings.burnAfterReading && !secretData.passphrase?.trim());
  };

  const handleGenerate = async () => {
    const { secret, passphrase } = secretData;
    setIsLoading(true);
    setError(null);
    try {
      const secretString = typeof secret === 'string' ? secret : JSON.stringify(secret);
      const encryptedData = await encrypt(secretString, passphrase);

      const expirationDate = calculateExpirationDate(settings.expiration);
      const uniqueKey = generateRandomKey();

      await apiService.post('/api/v1/secret', {
        key: uniqueKey,
        type: typeof secret === 'string' ? 'plain-text' : 'json-object',
        encryptedSecret: encryptedData.encryptedMessage,
        expirationDate: expirationDate.toISOString(),
        burnAfterRead: settings.burnAfterReading,
      });

      const uriPart = generateUriPart(uniqueKey, encryptedData);
      const fullUrl = `${globalThis.location.origin}/secret/${uriPart}`;
      setGeneratedUrl(fullUrl);
    } catch (err) {
      console.error("Failed to generate secret:", err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setGeneratedUrl(null);
    setSecretData({
      secret: "",
    });
  };

  const tabs = React.useMemo(() => [
    {
      id: "share",
      label: t('home.tabs.share'),
      content: (
        <ShareSecretTab
          data={secretData}
          onChange={setSecretData}
          passphraseRequired={!settings.burnAfterReading}
        />
      ),
    },
    {
      id: "settings",
      label: t('home.tabs.settings'),
      content: (
        <SettingsTab
          defaultSettings={settings}
          onChange={setSettings}
        />
      ),
    },
  ], [t, secretData, settings]);

  return (
    <div className="flex flex-col gap-6 w-full max-w-lg mx-auto px-4 sm:px-0">
      {!generatedUrl && (
        <div className="flex flex-col gap-8">
          <TabSlider tabs={tabs} />
          <div className="flex flex-col gap-3">
            <button
              onClick={handleGenerate}
              disabled={isLoading || (isButtonDisabled())}
              className="w-full h-12 bg-black dark:bg-white text-white dark:text-black rounded-md font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base active:scale-[0.98]"
            >
              {isLoading ? t('home.share.generating') : t('home.share.generateButton')}
            </button>
            {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}
          </div>
        </div>
      )}
      {generatedUrl && (
        <GeneratedUrl
          url={generatedUrl}
          onNewSecret={handleReset}
        />
      )}
    </div>
  );
};
