'use client';

import React, { ReactNode } from 'react';
import '@/i18n';

export function I18nProvider({ children }: Readonly<{ children: ReactNode }>) {
  return <>{children}</>;
}
