"use client";

import {useEffect, useRef, useState} from "react";
import {useCrypto} from "@/app/_hooks/useCrypto";
import {useParams} from "next/navigation";
import {Flame} from "lucide-react";
import {useTranslation} from "react-i18next";
import {JsonObjectSecret} from "@/components/JsonObjectSecret";
import {PlainTextSecret} from "@/components/PlainTextSecret";
import {ErrorDisplay} from "@/components/ErrorDisplay";
import {SecretNotFound} from "@/components/SecretNotFound";
import {ProgressIndicator} from "@/components/ProgressIndicator";
import {useFetchSecret} from "@/components/SecretFetchProvider";
import {blockSpacing, Button, Card, CardContent, cn, colorTokens, CopyButton, gapTokens, Header, Input, Text} from "@/components/atoms";

export default function SecretDisplay() {
  const { t } = useTranslation();
  const tRef = useRef(t);
  useEffect(() => {
    tRef.current = t;
  }, [t]);
  const params = useParams();
  const uri = params.uri as string;
  const { parseUriPart, decrypt } = useCrypto();

  const hash = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
  const { uniqueKey, key } = parseUriPart(decodeURIComponent(uri), hash);

  const { data: secretResponse, error: fetchError, isLoading } = useFetchSecret(uniqueKey);

  const [secret, setSecret] = useState<string | null>(null);
  const [passphrase, setPassphrase] = useState<string>('');
  const [isLocked, setIsLocked] = useState(false);
  const [decryptError, setDecryptError] = useState<string | null>(null);
  const [isProgressFinished, setIsProgressFinished] = useState(false);

  const error = fetchError ?? decryptError;
  const type = secretResponse?.type ?? null;

  useEffect(() => {
    if (!secretResponse) return;
    let cancelled = false;
    (async () => {
      try {
        const decrypted = await decrypt(secretResponse.encryptedSecret, key);
        if (cancelled) return;
        setSecret(decrypted);
        setIsLocked(false);
      } catch (err) {
        if (cancelled) return;
        console.info('Failed to decrypt secret:', (err as Error).message || 'Unknown error');
        setIsLocked(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [secretResponse, key, decrypt]);

  const handleDecrypt = (e: React.FormEvent) => {
    e.preventDefault();
    setDecryptError(null);
    if (!secretResponse) return;
    (async () => {
      try {
        const decrypted = await decrypt(secretResponse.encryptedSecret, key, passphrase);
        setSecret(decrypted);
        setIsLocked(false);
      } catch (err) {
        console.info('Failed to decrypt secret:', (err as Error).message || 'Unknown error');
        setIsLocked(true);
        setDecryptError(tRef.current('home.secret.invalidPassphrase'));
      }
    })();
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
