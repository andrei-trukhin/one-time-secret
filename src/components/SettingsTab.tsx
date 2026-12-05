"use client";

import React, {useState} from "react";
import {
  blockSpacing,
  Button,
  Card,
  CardContent,
  cn,
  colorTokens,
  DescriptionBlock,
  gapTokens,
  SelectDialog
} from "@/components/atoms";
import {ExpirationValue, SecretSettings} from "@/types/settings";
import {EXPIRATION_OPTIONS} from "@/constants/expiration";
import {useTranslation} from "react-i18next";
import {Flame} from "lucide-react";

interface SettingsTabProps {
  defaultSettings?: SecretSettings;
  onChange: (settings: SecretSettings) => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({ defaultSettings, onChange }) => {
  const { t } = useTranslation();
  const [expiration, setExpiration] = useState<ExpirationValue>(defaultSettings?.expiration || "1d");
  const [burnAfterReading, setBurnAfterReading] = useState(defaultSettings?.burnAfterReading || false);

  const handleExpirationChange = (value: ExpirationValue) => {
    setExpiration(value);
    onChange({ expiration: value, burnAfterReading });
  };

  const handleBurnChange = () => {
    setBurnAfterReading(!burnAfterReading);
    onChange({expiration, burnAfterReading: !burnAfterReading});
  };

  const localizedExpirationOptions = EXPIRATION_OPTIONS.map(option => ({
    id: option.value,
    label: t(`home.settings.expirationOptions.${option.value}`),
  }));

  return (
      <Card>
        <CardContent className={cn(
            'flex flex-col',
            gapTokens.md
        )}>
          <SelectDialog
              id="expiration"
              label={t('home.settings.expirationLabel')}
              options={localizedExpirationOptions}
              value={expiration}
              onChange={handleExpirationChange}
              fullWidth
          />
          <div className={cn(
              'flex items-center',
              gapTokens.md,
              blockSpacing.sm
          )}>
            <Button
                onClick={handleBurnChange}
                variant={burnAfterReading ? 'inset-danger' : 'ghost'}
            >
              <Flame className={cn(
                  burnAfterReading ? colorTokens.neutral.text : colorTokens.neutral.textMuted
              )}/>
            </Button>
            <div className={cn(
                'flex items-start',
            )}>
              <DescriptionBlock
                  className={cn(
                      'flex items-start text-left',
                      burnAfterReading ? colorTokens.neutral.textMuted : colorTokens.neutral.text
                  )}
                  variant={"tiny"}
                  header={t('home.settings.burnLabel')}
                  description={t('home.settings.notBurn.recommendation')}/>
            </div>
          </div>
        </CardContent>
      </Card>
  );
};
