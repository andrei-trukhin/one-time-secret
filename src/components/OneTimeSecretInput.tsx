"use client";

import {ShareSecretTab} from "@/components/ShareSecretTab";
import {SettingsTab} from "@/components/SettingsTab";
import {GeneratedUrl} from "@/components/GeneratedUrl";
import {SecretSettings} from "@/types/settings";
import {SecretData} from "@/types/secret";
import React, {useState} from "react";
import {useCrypto} from "@/app/_hooks/useCrypto";
import {useExpiration} from "@/app/_hooks/useExpiration";
import {apiService} from "@/lib/http.service";
import {useTranslation} from "react-i18next";
import {blockSpacing, Button, cn, gapTokens} from "@/components/atoms";
import {ProgressIndicator} from "@/components/ProgressIndicator";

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

      const { path, hash } = generateUriPart(uniqueKey, encryptedData);
      const fullUrl = `${globalThis.location.origin}/secret/${path}#${hash}`;
      setGeneratedUrl(fullUrl);
    } catch (err) {
      console.error("Failed to generate secret:", err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setIsLoading(false);
    }
  };

  const handleProgressFinished = () => {
    setIsLoading(false);
  }

  const handleReset = () => {
    setGeneratedUrl(null);
    setSecretData({
      secret: "",
    });
  };

  return (
    <div className={cn(
        "flex flex-col w-full"
    )}>
      {!isLoading && !generatedUrl && (
        <div className="flex flex-col gap-8">
          <ShareSecretTab
              data={secretData}
              onChange={setSecretData}
              passphraseRequired={!settings.burnAfterReading}
          />
          <SettingsTab
              defaultSettings={settings}
              onChange={setSettings}
          />
          <div className="flex flex-col gap-3">
            <Button
              onClick={handleGenerate}
              disabled={isLoading || (isButtonDisabled())}
            >
              {isLoading ? t('home.share.generating') : t('home.share.generateButton')}
            </Button>
            {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}
          </div>
        </div>
      )}

      {isLoading && (
          <div className={cn(
              'flex flex-col',
              gapTokens.sm,
              blockSpacing.sm
          )}>
            <ProgressIndicator
                onProgressCompleted={() => {
                  handleProgressFinished()
                }}
                doFinishProgress={generatedUrl != null}
                inProgressLabel={t('home.share.progress.encrypting')}
                finalizingLabel={t('home.share.progress.finalizing')}
                infoHeader={t('home.share.progress.almostThere')}
                infoDescription={t('home.share.progress.almostThereDescription')}
            />
          </div>
      )}

      {!isLoading && generatedUrl && (
        <GeneratedUrl
          url={generatedUrl}
          onNewSecret={handleReset}
        />
      )}
    </div>
  );
};
