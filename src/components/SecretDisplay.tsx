"use client";

import {useCallback, useEffect, useState} from "react";
import {useCrypto} from "@/app/_hooks/useCrypto";
import {apiService} from "@/lib/http.service";
import {useParams} from "next/navigation";
import {Check, Copy, Flame} from "lucide-react";
import {Input} from "@/components/Input";
import {useTranslation} from "react-i18next";
import {JsonObjectSecret} from "@/components/JsonObjectSecret";
import {PlainTextSecret} from "@/components/PlainTextSecret";
import {ErrorDisplay} from "@/components/ErrorDisplay";
import {SecretNotFound} from "@/components/SecretNotFound";

interface SecretResponse {
  type: 'plain-text' | 'json-object';
  encryptedSecret: string;
  burnAfterRead: boolean;
}

export default function SecretDisplay() {
  const { t } = useTranslation();
  const params = useParams();
  const uri = params.uri as string;
  const { parseUriPart, decrypt } = useCrypto();
  
  const [secret, setSecret] = useState<string | null>(null);
  const [secretResponse, setSecretResponse] = useState<SecretResponse | undefined>(undefined);
  const [type, setType] = useState<'plain-text' | 'json-object' | null>(null);
  const [passphrase, setPassphrase] = useState<string>('');
  const [isLocked, setIsLocked] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCopied, setIsCopied] = useState(false);

  const { uniqueKey, key } = parseUriPart(decodeURIComponent(uri));

  const fetchSecret = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiService.fetch(`/api/v1/secret/key/${uniqueKey}`);
      if (!data.ok) {
        if (data.status === 404) {
          setError(t('home.secret.notFound'));
          setIsLoading(false);
          return;
        }
      }
      const secretResponse: SecretResponse = await data.json();
      setType(secretResponse.type);
      console.log('Fetched secret:', secretResponse);
      return secretResponse;
    } catch (err) {
      console.error(err);
      setError(t('home.secret.notFound'));
    } finally {
      setIsLoading(false);
    }
  }, [uniqueKey, t]);

  const decryptSecret = useCallback(async (providedPassphrase?: string) => {
    if (secretResponse) {
      try {
        console.log('Decrypting secret...', key, providedPassphrase, uniqueKey);
        const decrypted = await decrypt(secretResponse.encryptedSecret, key, providedPassphrase, uniqueKey);
        setSecret(decrypted);
        setIsLocked(false);
        console.log('Decrypted secret:', decrypted);
      } catch (err) {
        console.info('Failed to decrypt secret:', (err as Error).message || 'Unknown error');
        setIsLocked(true);
        if (providedPassphrase) {
          setError(t('home.secret.invalidPassphrase'));
        }
      }
    }
  }, [secretResponse, key, uniqueKey, decrypt, t]);

  useEffect(() => {
    fetchSecret().then((data) => {
      console.log('Fetched secret data:', data);
      setSecretResponse(data);
    });
  }, [fetchSecret]);

  useEffect(() => {
    decryptSecret();
  }, [decryptSecret, secretResponse]);

  const handleDecrypt = (e: React.FormEvent) => {
    e.preventDefault();
    decryptSecret(passphrase);
  };

  const handleCopy = () => {
    if (secret) {
      navigator.clipboard.writeText(secret);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-full max-w-md py-2 px-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-zinc-900 dark:border-zinc-50"></div>
      </div>
    );
  }

  if (error && !isLocked) {
    if (error === t('home.secret.notFound')) {
      return (
          <div className="flex flex-col items-center justify-center w-full">
            <SecretNotFound/>
          </div>
      );
    }
    return (
        <div className="flex flex-col items-center justify-center w-full">
          <ErrorDisplay message={error}/>
        </div>
    );
  }

  if (isLocked) {
    return (
      <div className="flex flex-col gap-4 w-full max-w-lg mx-auto px-4 sm:px-0">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-black dark:text-zinc-50">{t('home.secret.title')}</h2>
          {secretResponse?.burnAfterRead && (
            <div className="flex items-center gap-1.5 text-orange-600 dark:text-orange-400">
              <Flame className="w-4 h-4" />
              <span className="text-sm font-medium">{t('home.secret.burnAfterReadNotice')}</span>
            </div>
          )}
          <p className="text-zinc-500 text-sm">{t('home.secret.passphraseRequired')}</p>
        </div>
        <form onSubmit={handleDecrypt} className="flex flex-col gap-4">
          <Input
            type="password"
            value={passphrase}
            onChange={(e) => setPassphrase(e.target.value)}
            placeholder={t('home.secret.passphrasePlaceholder')}
            error={error || undefined}
            autoFocus
          />
          <button
            type="submit"
            className="w-full bg-black dark:bg-zinc-50 text-white dark:text-black h-12 rounded-md font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors active:scale-[0.98]"
          >
            {t('home.secret.decryptButton')}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full max-w-lg mx-auto px-4 sm:px-0">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-black dark:text-zinc-50">{t('home.secret.title')}</h2>
          {secretResponse?.burnAfterRead && (
            <div className="flex items-center gap-1.5 text-orange-600 dark:text-orange-400">
              <Flame className="w-4 h-4" />
              <span className="text-sm font-medium">{t('home.secret.burnAfterReadNotice')}</span>
            </div>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center justify-center gap-2 text-sm px-4 py-2 rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-950 dark:text-zinc-50 transition-colors active:scale-[0.98]"
        >
          {isCopied ? (
            <>
              <Check className="w-4 h-4" />
              {t('home.secret.copied')}
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              {t('home.secret.copyButton')}
            </>
          )}
        </button>
      </div>
      
      <div className="relative">
        {type === 'json-object' ? (
          <JsonObjectSecret secret={secret || ""} />
        ) : (
          <PlainTextSecret secret={secret || ""} />
        )}
      </div>
    </div>
  );
}
