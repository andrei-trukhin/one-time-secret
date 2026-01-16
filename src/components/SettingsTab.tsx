"use client";

import React, { useState } from "react";
import { Dropdown } from "@/components/Dropdown";
import { SecretSettings, ExpirationValue } from "@/types/settings";
import { EXPIRATION_OPTIONS } from "@/constants/expiration";
import { useTranslation } from "react-i18next";

interface SettingsTabProps {
  defaultSettings?: SecretSettings;
  onChange: (settings: SecretSettings) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({ defaultSettings, onChange }) => {
  const { t } = useTranslation();
  const [expiration, setExpiration] = useState<ExpirationValue>(defaultSettings?.expiration || "1d");
  const [burnAfterReading, setBurnAfterReading] = useState(defaultSettings?.burnAfterReading || false);

  const handleExpirationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as ExpirationValue;
    setExpiration(value);
    onChange({ expiration: value, burnAfterReading });
  };

  const handleBurnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.checked;
    setBurnAfterReading(value);
    onChange({ expiration, burnAfterReading: value });
  };

  return (
    <div className="w-full max-sm space-y-4">
      <Dropdown
        id="expiration"
        label={t('home.settings.expirationLabel')}
        options={EXPIRATION_OPTIONS}
        value={expiration}
        onChange={handleExpirationChange}
      />
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="burn"
          className="w-4 h-4"
          checked={burnAfterReading}
          onChange={handleBurnChange}
        />
        <label htmlFor="burn" className="text-sm text-zinc-600 dark:text-zinc-400">
          {t('home.settings.burnLabel')}
        </label>
      </div>
    </div>
  );
};
