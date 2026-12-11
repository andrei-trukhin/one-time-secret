"use client";

import React, {useCallback, useState} from "react";
import {SecretData} from "@/types/secret";
import {Switcher} from "@/components/Switcher";
import {JsonEditor} from "@/components/JsonEditor";
import {useTranslation} from "react-i18next";
import {Button, Card, CardContent, cn, colorTokens, DescriptionBlock, gapTokens, Input} from "@/components/atoms";

interface ShareSecretTabProps {
  data: SecretData;
  onChange: (data: SecretData) => void;
  passphraseRequired?: boolean;
}

export const ShareSecretTab: React.FC<ShareSecretTabProps> = ({ data, onChange, passphraseRequired }) => {
  const { t } = useTranslation();
  const [mode, setMode] = useState<"text" | "json">("text");
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [passphrase, setPassphrase] = useState<string | null>(null);

  const handleSecretChange = useCallback((secret: string | Record<string, string>) => {
    onChange({ ...data, secret });
  }, [onChange, data]);

  const handlePassphraseChange = useCallback((passphrase: string) => {
    onChange({ ...data, passphrase: passphrase || undefined });
    setPassphrase(passphrase);
  }, [onChange, data]);

  const modeOptions: [{ id: string; label: string }, { id: string; label: string }] = [
    { id: "text", label: t('home.share.modeText') },
    { id: "json", label: t('home.share.modeJson') },
  ];

  return (
    <div className="w-full space-y-6">
      <Switcher
        options={modeOptions}
        activeId={mode}
        onChange={(id) => setMode(id as "text" | "json")}
      />

      {mode === "text" ? (
          <Card className={"w-full"}>
            <CardContent className={cn(
                'flex flex-col',
                gapTokens.md
            )}>
              <Input
                  id="secret"
                  label={t('home.share.secretLabel')}
                  placeholder={t('home.share.secretPlaceholder')}
                  hint={t('home.share.secretHelper')}
                  value={typeof data.secret === 'string' ? data.secret : ''}
                  onChange={(e) => handleSecretChange(e.target.value)}
                  required
                  rows={6}
              />
            </CardContent>
          </Card>

      ) : (
        <div className="flex flex-col gap-1.5 w-full items-start">

          <Card className={"w-full"}>
            <CardContent className={cn(
                'flex flex-col',
                gapTokens.sm,
            )}>
              <JsonEditor
                  onChange={handleSecretChange}
                  labels={{
                    key: t('home.share.keyLabel'),
                    value: t('home.share.valueLabel'),
                    add: t('home.share.addLabel'),
                    remove: t('home.share.removeLabel'),
                  }}
              />
              <div className={cn(
                  'flex justify-center'
              )}>
                <DescriptionBlock
                    className={cn(
                        colorTokens.neutral.textMuted
                    )}
                    variant={"tiny"}
                    header={""}
                    description={t('home.share.secretHelper')}/>
              </div>
            </CardContent>
          </Card>

        </div>
      )}

      {(!passphraseRequired && !showPassphrase) && (
          <div className={cn(
              'flex justify-center'
          )}>
            <Button variant={"ghost"} onClick={() => setShowPassphrase(true)}>
              {t('home.share.addPassphrase')}
            </Button>
          </div>
      )}

      {(passphraseRequired || showPassphrase) && (
          <Card className={"w-full"}>
            <CardContent>
              <Input
                  id="passphrase"
                  label={t('home.share.passphraseLabel')}
                  placeholder={t('home.share.passphrasePlaceholder')}
                  hint={t('home.share.passphraseHint')}
                  type="password"
                  value={data.passphrase || ""}
                  required={passphraseRequired}
                  error={((passphrase == null || passphrase === '') && passphraseRequired) ? t('home.share.passphraseRequiredError') : undefined}
                  onChange={(e) => handlePassphraseChange(e.target.value)}
              />
            </CardContent>
          </Card>

      )}
    </div>
  );
};
