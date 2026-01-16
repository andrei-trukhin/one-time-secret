"use client";

import { TabSlider } from "@/components/TabSlider";
import { ShareSecretTab } from "@/components/ShareSecretTab";
import { SettingsTab } from "@/components/SettingsTab";
import { GeneratedUrl } from "@/components/GeneratedUrl";
import { SecretSettings } from "@/types/settings";
import React, { useState } from "react";

interface OneTimeSecretInputProps {
  dict: {
    home: {
      tabs: {
        share: string;
        settings: string;
      };
      share: {
        secretLabel: string;
        secretPlaceholder: string;
        secretHelper: string;
        passphraseLabel: string;
        passphrasePlaceholder: string;
        generateButton: string;
        modeText: string;
        modeJson: string;
        keyLabel: string;
        valueLabel: string;
        addLabel: string;
        removeLabel: string;
        copyLabel: string;
        copiedLabel: string;
        newSecretButton: string;
      };
      settings: {
        expirationLabel: string;
        burnLabel: string;
      };
    };
  };
}

export const OneTimeSecretInput: React.FC<OneTimeSecretInputProps> = ({ dict }) => {
  const [settings, setSettings] = useState<SecretSettings>({
    burnAfterReading: true,
    expiration: '1d',
  });
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const handleGenerate = (secret: string | Record<string, string>, passphrase?: string) => {
    console.log("Secret:", secret, "Passphrase:", passphrase, "Settings:", settings);
    // TODO: implement generation logic
    // For now, simulate a generated URL
    const mockUrl = `https://ots.example.com/secret/${Math.random().toString(36).substring(7)}`;
    setGeneratedUrl(mockUrl);
  };

  const handleReset = () => {
    setGeneratedUrl(null);
  };

  const tabs = [
    {
      id: "share",
      label: dict.home.tabs.share,
      content: (
        <ShareSecretTab
          dict={dict.home.share}
          onGenerate={handleGenerate}
        />
      ),
    },
    {
      id: "settings",
      label: dict.home.tabs.settings,
      content: (
        <SettingsTab
          dict={dict.home.settings}
          defaultSettings={settings}
          onChange={setSettings}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6 w-full max-w-md">
      {!generatedUrl && <TabSlider tabs={tabs} />}
      {generatedUrl && (
        <GeneratedUrl
          url={generatedUrl}
          copyLabel={dict.home.share.copyLabel}
          copiedLabel={dict.home.share.copiedLabel}
          newSecretLabel={dict.home.share.newSecretButton}
          onNewSecret={handleReset}
        />
      )}
    </div>
  );
};
