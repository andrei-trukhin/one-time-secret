"use client";

import { TabSlider } from "@/components/TabSlider";
import { ShareSecretTab } from "@/components/ShareSecretTab";
import { SettingsTab } from "@/components/SettingsTab";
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

  const handleGenerate = (secret: string, passphrase?: string) => {
    console.log("Secret:", secret, "Passphrase:", passphrase, "Settings:", settings);
    // TODO: implement generation logic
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

  return <TabSlider tabs={tabs} className="max-w-md" />;
};
