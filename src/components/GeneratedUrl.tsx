"use client";

import React from "react";
import {useTranslation} from "react-i18next";
import {Button, Card, CardContent, cn, CopyButton, DescriptionBlock, Text} from "@/components/atoms";

interface GeneratedUrlProps {
  url: string;
  onNewSecret?: () => void;
  className?: string;
}

export const GeneratedUrl: React.FC<GeneratedUrlProps> = ({
  url,
  onNewSecret,
  className = "",
}) => {
  const { t } = useTranslation();

  return (
    <div className={`w-full space-y-4 ${className}`}>
      <div className="flex flex-col sm:flex-row gap-2">
        <Card>
          <CardContent>
            <Text className={"truncate"} size={"small"}>
              {url}
            </Text>
          </CardContent>
        </Card>
        <div className={cn(
            'flex flex-col justify-center'
        )}>
          <CopyButton
              value={url}
              copyLabel={t('home.share.copyLabel')}
              copiedLabel={t('home.share.copiedLabel')}
          />
        </div>

      </div>

      <Card variant={"subtle"}>
        <CardContent>
          <DescriptionBlock
              variant={"small"}
              header={t('home.share.linkSafetyTitle')}
              description={t('home.share.linkSafetyDescription')}/>
        </CardContent>
      </Card>

      {onNewSecret && (
          <div className={cn(
              'flex justify-center w-full'
          )}>
            <Button
                variant={'ghost'}
                onClick={onNewSecret}>
              {t('home.share.newSecretButton')}
            </Button>
          </div>
      )}
    </div>
  );
};
