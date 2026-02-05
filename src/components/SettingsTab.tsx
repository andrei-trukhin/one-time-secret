"use client";

import React, {useState} from "react";
import {Dropdown} from "@/components/Dropdown";
import {ExpirationValue, SecretSettings} from "@/types/settings";
import {EXPIRATION_OPTIONS} from "@/constants/expiration";
import {useTranslation} from "react-i18next";
import {OctagonAlert} from "lucide-react";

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

  const localizedExpirationOptions = EXPIRATION_OPTIONS.map(option => ({
    ...option,
    label: t(`home.settings.expirationOptions.${option.value}`)
  }));

  return (
    <div className="w-full space-y-6">
      <Dropdown
        id="expiration"
        label={t('home.settings.expirationLabel')}
        options={localizedExpirationOptions}
        value={expiration}
        onChange={handleExpirationChange}
      />
      <div className="flex flex-col gap-1.5 w-full items-start">
        <div className="flex items-start gap-3 p-1">
          <input
              type="checkbox"
              id="burn"
              className="mt-0.5 w-5 h-5 rounded border-zinc-300 text-black focus:ring-black dark:border-zinc-700 dark:bg-black dark:checked:bg-zinc-50 dark:focus:ring-zinc-50 transition-colors"
              checked={burnAfterReading}
              onChange={handleBurnChange}
          />
          <label htmlFor="burn"
                 className="text-sm font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer select-none">
            {t('home.settings.burnLabel')}
          </label>
        </div>
        {!burnAfterReading && (<div className="flex items-center gap-2 text-orange-600 dark:text-orange-300">
          <OctagonAlert/>
          <span className="text-sm text-start font-medium">
            {t('home.settings.notBurn.recommendation')}
          </span>
        </div>)}
      </div>

    </div>
  );
};
