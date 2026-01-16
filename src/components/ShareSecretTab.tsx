"use client";

import React, { useState } from "react";
import { Input } from "@/components/Input";
import { Textarea } from "@/components/Textarea";
import { Switcher } from "@/components/Switcher";
import { JsonEditor } from "@/components/JsonEditor";
import { useTranslation } from "react-i18next";

interface ShareSecretTabProps {
  onGenerate: (secret: string | Record<string, string>, passphrase?: string) => void;
}

export const ShareSecretTab: React.FC<ShareSecretTabProps> = ({ onGenerate }) => {
  const { t } = useTranslation();
  const [mode, setMode] = useState<"text" | "json">("text");
  const [secret, setSecret] = useState("");
  const [jsonSecret, setJsonSecret] = useState<Record<string, string>>({});
  const [passphrase, setPassphrase] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(mode === "text" ? secret : jsonSecret, passphrase);
  };

  const modeOptions: [{ id: string; label: string }, { id: string; label: string }] = [
    { id: "text", label: t('home.share.modeText') },
    { id: "json", label: t('home.share.modeJson') },
  ];

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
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
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          required
        />
      ) : (
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {t('home.share.secretLabel')}
          </label>
          <JsonEditor
            onChange={setJsonSecret}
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
        value={passphrase}
        onChange={(e) => setPassphrase(e.target.value)}
      />
      <button
        type="submit"
        className="w-full h-10 bg-black dark:bg-white text-white dark:text-black rounded-md font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
      >
        {t('home.share.generateButton')}
      </button>
    </form>
  );
};
