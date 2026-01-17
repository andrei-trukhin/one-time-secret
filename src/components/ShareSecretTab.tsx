"use client";

import React, { useState } from "react";
import { SecretData } from "@/types/secret";
import { Input } from "@/components/Input";
import { Textarea } from "@/components/Textarea";
import { Switcher } from "@/components/Switcher";
import { JsonEditor } from "@/components/JsonEditor";
import { useTranslation } from "react-i18next";

interface ShareSecretTabProps {
  data: SecretData;
  onChange: (data: SecretData) => void;
}

export const ShareSecretTab: React.FC<ShareSecretTabProps> = ({ data, onChange }) => {
  const { t } = useTranslation();
  const [mode, setMode] = useState<"text" | "json">("text");

  const handleSecretChange = (secret: string | Record<string, string>) => {
    onChange({ ...data, secret });
  };

  const handlePassphraseChange = (passphrase: string) => {
    onChange({ ...data, passphrase: passphrase || undefined });
  };

  const modeOptions: [{ id: string; label: string }, { id: string; label: string }] = [
    { id: "text", label: t('home.share.modeText') },
    { id: "json", label: t('home.share.modeJson') },
  ];

  return (
    <div className="w-full max-w-sm space-y-4">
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
        />
      ) : (
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {t('home.share.secretLabel')}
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
        onChange={(e) => handlePassphraseChange(e.target.value)}
      />
    </div>
  );
};
