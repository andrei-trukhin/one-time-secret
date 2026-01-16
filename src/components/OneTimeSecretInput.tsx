"use client";

import { TabSlider } from "@/components/TabSlider";
import { ShareSecretTab } from "@/components/ShareSecretTab";
import { SettingsTab } from "@/components/SettingsTab";
import { GeneratedUrl } from "@/components/GeneratedUrl";
import { SecretSettings } from "@/types/settings";
import React, { useState } from "react";
import { useCrypto } from "@/app/_hooks/useCrypto";
import { apiService } from "@/lib/http.service";
import { useTranslation } from "react-i18next";

export const OneTimeSecretInput: React.FC = () => {
  const { t } = useTranslation();
  const { encrypt, generateUriPart } = useCrypto();
  const [settings, setSettings] = useState<SecretSettings>({
    burnAfterReading: true,
    expiration: '1d',
  });
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (secret: string | Record<string, string>, passphrase?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const secretString = typeof secret === 'string' ? secret : JSON.stringify(secret);
      const encryptedData = await encrypt(secretString, passphrase);

      const expirationDate = new Date();
      if (settings.expiration === '1h') {
        expirationDate.setHours(expirationDate.getHours() + 1);
      } else if (settings.expiration === '1d') {
        expirationDate.setDate(expirationDate.getDate() + 1);
      } else if (settings.expiration === '7d') {
        expirationDate.setDate(expirationDate.getDate() + 7);
      }

      await apiService.post('/api/v1/secret', {
        key: encryptedData.hashedMessage,
        type: typeof secret === 'string' ? 'plain-text' : 'json-object',
        encryptedSecret: encryptedData.encryptedMessage,
        expirationDate: expirationDate.toISOString(),
        burnAfterRead: settings.burnAfterReading,
      });

      const uriPart = generateUriPart(encryptedData.hashedMessage, encryptedData);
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
  };

  const tabs = [
    {
      id: "share",
      label: t('home.tabs.share'),
      content: (
        <ShareSecretTab
          onGenerate={handleGenerate}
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
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-md">
      {!generatedUrl && (
        <>
          <TabSlider tabs={tabs} />
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          {isLoading && <p className="text-zinc-500 text-sm mt-2">Generating...</p>}
        </>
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
