"use client";

import { useTranslation } from "react-i18next";
import {DescriptionBlock} from "@/components/atoms";

export function Title() {
  const { t } = useTranslation();
  return (
      <DescriptionBlock
          className={"justify-center text-center"}
          header={t('home.header.title')}
          description={t('home.header.subtitle')}/>
  );
}
