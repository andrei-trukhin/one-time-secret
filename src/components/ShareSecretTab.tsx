"use client";

import React, { useState } from "react";
import { Input } from "@/components/Input";

interface ShareSecretTabProps {
  dict: {
    secretLabel: string;
    secretPlaceholder: string;
    secretHelper: string;
    passphraseLabel: string;
    passphrasePlaceholder: string;
    generateButton: string;
  };
  onGenerate: (secret: string, passphrase?: string) => void;
}

export const ShareSecretTab: React.FC<ShareSecretTabProps> = ({ dict, onGenerate }) => {
  const [secret, setSecret] = useState("");
  const [passphrase, setPassphrase] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(secret, passphrase);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
      <Input
        id="secret"
        label={dict.secretLabel}
        placeholder={dict.secretPlaceholder}
        type="text"
        helperText={dict.secretHelper}
        value={secret}
        onChange={(e) => setSecret(e.target.value)}
        required
      />
      <Input
        id="passphrase"
        label={dict.passphraseLabel}
        placeholder={dict.passphrasePlaceholder}
        type="password"
        value={passphrase}
        onChange={(e) => setPassphrase(e.target.value)}
      />
      <button
        type="submit"
        className="w-full h-10 bg-black dark:bg-white text-white dark:text-black rounded-md font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
      >
        {dict.generateButton}
      </button>
    </form>
  );
};
