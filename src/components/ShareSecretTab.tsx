"use client";

import React, { useState, useCallback } from "react";
import { SecretData } from "@/types/secret";
import { Input } from "@/components/Input";
import { Textarea } from "@/components/Textarea";
import { Switcher } from "@/components/Switcher";
import { JsonEditor } from "@/components/JsonEditor";
import { useTranslation } from "react-i18next";

interface ShareSecretTabProps {
  data: SecretData;
  onChange: (data: SecretData) => void;
  passphraseRequired?: boolean;
}

export const ShareSecretTab: React.FC<ShareSecretTabProps> = ({ data, onChange, passphraseRequired }) => {
  const { t } = useTranslation();
  const [mode, setMode] = useState<"text" | "json">("text");

  const handleSecretChange = useCallback((secret: string | Record<string, string>) => {
    onChange({ ...data, secret });
  }, [onChange, data]);

  const handlePassphraseChange = useCallback((passphrase: string) => {
    onChange({ ...data, passphrase: passphrase || undefined });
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
        <Textarea
          id="secret"
          label={t('home.share.secretLabel')}
          placeholder={t('home.share.secretPlaceholder')}
          helperText={t('home.share.secretHelper')}
          value={typeof data.secret === 'string' ? data.secret : ''}
          onChange={(e) => handleSecretChange(e.target.value)}
          required
          rows={6}
        />
      ) : (
        <div className="flex flex-col gap-1.5 w-full items-start">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {t('home.share.secretLabel')} <span className="text-red-500">*</span>
          </label>
          <JsonEditor
            onChange={handleSecretChange}
            labels={{
              key: t('home.share.keyLabel'),
              value: t('home.share.valueLabel'),
              add: t('home.share.addLabel'),
              remove: t('home.share.removeLabel'),
            }}
          />
        </div>
      )}

      <Input
        id="passphrase"
        label={t('home.share.passphraseLabel')}
        placeholder={t('home.share.passphrasePlaceholder')}
        type="password"
        value={data.passphrase || ""}
        required={passphraseRequired}
        onChange={(e) => handlePassphraseChange(e.target.value)}
      />
    </div>
  );
};
