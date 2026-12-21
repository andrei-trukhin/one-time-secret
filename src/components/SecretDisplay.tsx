"use client";

import {useCallback, useEffect, useRef, useState} from "react";
import {useCrypto} from "@/app/_hooks/useCrypto";
import {apiService} from "@/lib/http.service";
import {useParams} from "next/navigation";
import {Flame} from "lucide-react";
import {useTranslation} from "react-i18next";
import {JsonObjectSecret} from "@/components/JsonObjectSecret";
import {PlainTextSecret} from "@/components/PlainTextSecret";
import {ErrorDisplay} from "@/components/ErrorDisplay";
import {SecretNotFound} from "@/components/SecretNotFound";
import {ProgressIndicator} from "@/components/ProgressIndicator";
import {blockSpacing, Button, Card, CardContent, cn, colorTokens, CopyButton, gapTokens, Header, Input, Text} from "@/components/atoms";

interface SecretResponse {
  type: 'plain-text' | 'json-object';
  encryptedSecret: string;
  burnAfterRead: boolean;
}

export default function SecretDisplay() {
  const { t } = useTranslation();
  const tRef = useRef(t);
  tRef.current = t;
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
  const [isProgressFinished, setIsProgressFinished] = useState(false);

  const hash = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
  const { uniqueKey, key } = parseUriPart(decodeURIComponent(uri), hash);

  const fetchSecret = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiService.fetch(`/api/v1/secret/key/${uniqueKey}`);
      if (!data.ok) {
        if (data.status === 404) {
          setError(tRef.current('home.secret.notFound'));
          setIsLoading(false);
          return;
        }
      }
      const secretResponse: SecretResponse = await data.json();
      setType(secretResponse.type);
      return secretResponse;
    } catch (err) {
      console.error(err);
      setError(tRef.current('home.secret.notFound'));
    } finally {
      setIsLoading(false);
    }
  }, [uniqueKey]);

  const decryptSecret = useCallback(async (providedPassphrase?: string) => {
    if (secretResponse) {
      try {
        const decrypted = await decrypt(secretResponse.encryptedSecret, key, providedPassphrase);
        setSecret(decrypted);
        setIsLocked(false);
      } catch (err) {
        console.info('Failed to decrypt secret:', (err as Error).message || 'Unknown error');
        setIsLocked(true);
        if (providedPassphrase) {
          setError(tRef.current('home.secret.invalidPassphrase'));
        }
      }
    }
  }, [secretResponse, key, decrypt]);

  useEffect(() => {
    fetchSecret().then((data) => {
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

  const isDecryptionDone = !isLoading && (secret !== null || isLocked);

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

  if (!isProgressFinished) {
    return (
      <div className={cn(
        'flex flex-col',
        gapTokens.sm,
        blockSpacing.sm
      )}>
        <ProgressIndicator
          onProgressCompleted={() => setIsProgressFinished(true)}
          doFinishProgress={isDecryptionDone}
          inProgressLabel={t('home.secret.progress.decrypting')}
          finalizingLabel={t('home.secret.progress.finalizing')}
          infoHeader={t('home.secret.progress.almostThere')}
          infoDescription={t('home.secret.progress.almostThereDescription')}
        />
      </div>
    );
  }

  if (isLocked) {
    return (
      <div className={cn("flex flex-col w-full", gapTokens.lg)}>
        <div className={cn("flex flex-col", gapTokens.xs)}>
          <Header size={2}>{t('home.secret.title')}</Header>
          {secretResponse?.burnAfterRead && (
            <div className={cn("flex items-center gap-1.5", colorTokens.danger.text)}>
              <Flame className="w-4 h-4" />
              <Text size={"small"}>{t('home.secret.burnAfterReadNotice')}</Text>
            </div>
          )}
          <Text size={"small"} className={cn(colorTokens.neutral.textMuted)}>
            {t('home.secret.passphraseRequired')}
          </Text>
        </div>
        <form onSubmit={handleDecrypt} className={cn("flex flex-col", gapTokens.md)}>
          <Card className={"w-full"}>
            <CardContent>
              <Input
                id="passphrase"
                type="password"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder={t('home.secret.passphrasePlaceholder')}
                error={error || undefined}
                typeToggle
                autoFocus
              />
            </CardContent>
          </Card>
          <Button type="submit" fullWidth>
            {t('home.secret.decryptButton')}
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col w-full", gapTokens.lg)}>
      <div className={cn("flex flex-col sm:flex-row sm:justify-between sm:items-center", gapTokens.md)}>
        <div className={cn("flex flex-col", gapTokens.xs)}>
          <Header size={2}>{t('home.secret.title')}</Header>
          {secretResponse?.burnAfterRead && (
            <div className={cn("flex items-center gap-1.5", colorTokens.danger.text)}>
              <Flame className="w-4 h-4" />
              <Text size={"small"}>{t('home.secret.burnAfterReadNotice')}</Text>
            </div>
          )}
        </div>
        <CopyButton
          value={secret || ""}
          copyLabel={t('home.secret.copyButton')}
          copiedLabel={t('home.secret.copied')}
        />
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
