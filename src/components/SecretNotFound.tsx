"use client";

import {SearchX} from "lucide-react";
import {useTranslation} from "react-i18next";
import Link from "next/link";
import {blockSpacing, Button, Card, CardContent, cn, DescriptionBlock, gapTokens} from "@/components/atoms";

export function SecretNotFound() {
  const { t } = useTranslation();

  return (
    <div className={cn(
        'flex flex-col',
        'justify-center items-center',
        gapTokens.xxl
    )}>
        <Card variant={"shadowed"}>
            <CardContent>
                <SearchX/>
            </CardContent>
        </Card>

        <div className={'text-center'}>
            <DescriptionBlock
                header={t('home.secret.notFound')}
                description={t('home.secret.notFoundDescription', 'This secret may have already been read or it never existed.')}/>
        </div>

        <Link
            href="/"
        >
            <Button>
                {t('home.share.newSecretButton')}
            </Button>
        </Link>
    </div>
  );
}
