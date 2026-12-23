"use client";

import {createContext, ReactNode, useContext, useEffect, useMemo, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {apiService} from "@/lib/http.service";

export interface SecretResponse {
  type: 'plain-text' | 'json-object';
  encryptedSecret: string;
  burnAfterRead: boolean;
}

interface CacheEntry {
  data?: SecretResponse;
  error?: string;
  promise?: Promise<CacheEntry>;
}

interface SecretFetchContextValue {
  cache: Map<string, CacheEntry>;
}

const SecretFetchContext = createContext<SecretFetchContextValue | null>(null);

export function SecretFetchProvider({children}: Readonly<{children: ReactNode}>) {
  const value = useMemo<SecretFetchContextValue>(() => ({cache: new Map()}), []);
  return (
    <SecretFetchContext.Provider value={value}>
      {children}
    </SecretFetchContext.Provider>
  );
}

export interface UseFetchSecretResult {
  data: SecretResponse | undefined;
  error: string | null;
  isLoading: boolean;
}

export function useFetchSecret(uniqueKey: string): UseFetchSecretResult {
  const ctx = useContext(SecretFetchContext);
  if (!ctx) {
    throw new Error("useFetchSecret must be used within a SecretFetchProvider");
  }

  const {t} = useTranslation();
  const tRef = useRef(t);
  useEffect(() => {
    tRef.current = t;
  }, [t]);

  const [trackedKey, setTrackedKey] = useState(uniqueKey);
  const cached = ctx.cache.get(uniqueKey);
  const isResolved = !!cached && !cached.promise;
  const [data, setData] = useState<SecretResponse | undefined>(cached?.data);
  const [error, setError] = useState<string | null>(cached?.error ?? null);
  const [isLoading, setIsLoading] = useState<boolean>(!isResolved);

  if (trackedKey !== uniqueKey) {
    const current = ctx.cache.get(uniqueKey);
    const currentResolved = !!current && !current.promise;
    setTrackedKey(uniqueKey);
    setData(current?.data);
    setError(current?.error ?? null);
    setIsLoading(!currentResolved);
  }

  useEffect(() => {
    const existing = ctx.cache.get(uniqueKey);
    if (existing && !existing.promise) return;

    let cancelled = false;
    let entry = existing;
    if (!entry) {
      const promise = (async (): Promise<CacheEntry> => {
        try {
          const response = await apiService.fetch(`/api/v1/secret/key/${uniqueKey}`);
          if (!response.ok && response.status === 404) {
            const resolved: CacheEntry = {error: tRef.current('home.secret.notFound')};
            ctx.cache.set(uniqueKey, resolved);
            return resolved;
          }
          const secretResponse: SecretResponse = await response.json();
          const resolved: CacheEntry = {data: secretResponse};
          ctx.cache.set(uniqueKey, resolved);
          return resolved;
        } catch {
          const resolved: CacheEntry = {error: tRef.current('home.secret.notFound')};
          ctx.cache.set(uniqueKey, resolved);
          return resolved;
        }
      })();
      entry = {promise};
      ctx.cache.set(uniqueKey, entry);
    }

    entry.promise?.then((resolved) => {
      if (cancelled) return;
      setData(resolved.data);
      setError(resolved.error ?? null);
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [uniqueKey, ctx.cache]);

  return {data, error, isLoading};
}
