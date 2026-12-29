'use client';

import { useRouter } from 'next/navigation';
import { type JSX, Suspense, use, useEffect, useState } from 'react';
import Button from '../../components/Button/Button';
import Select from '../../components/Select/Select';
import {
  LOCALES,
  Locale,
  LocalizationContext,
  Localized,
} from '../../context/localization';
import { LocaleManager } from '../(root)/LocaleManager';

interface LicenseEntry {
  name: string;
  version: string;
  identifier: string;
  github: string;
  text: string;
}

export default function Licenses(): JSX.Element {
  const router = useRouter();
  const { locale, setLocale } = use(LocalizationContext);
  const [entries, setEntries] = useState<LicenseEntry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch('/licenses/data.json')
      .then((response) => {
        if (!response.ok) throw new Error('License data unavailable');
        return response.json();
      })
      .then(setEntries)
      .catch(() => setFailed(true));
  }, []);

  return (
    <div className="flex min-w-0 flex-col gap-8">
      <Suspense>
        <LocaleManager onLocaleChanged={setLocale} />
      </Suspense>
      <label
        htmlFor="license-language"
        className="ms-auto flex max-w-full flex-wrap items-center justify-end gap-x-4 gap-y-1"
      >
        <Localized id="licenses-language">
          <span>Language</span>
        </Localized>
        <Select
          id="license-language"
          className="bg-transparent py-0.5 text-right"
          value={locale || Locale.EN_US}
          onChange={(event) => {
            const next = event.currentTarget.value;
            setLocale(next);
            router.replace(`/licenses/?l=${encodeURIComponent(next)}`);
          }}
        >
          {Object.entries(LOCALES).map(([value, name]) => (
            <option value={value} key={value}>
              {name}
            </option>
          ))}
        </Select>
      </label>
      <h2 className="text-center font-semibold text-3xl">
        <Localized id="licenses">Licenses</Localized>
      </h2>
      {entries === null ? (
        <p aria-live="polite">
          {failed ? (
            <Localized id="licenses-error">
              License information could not be loaded.
            </Localized>
          ) : (
            <Localized id="licenses-loading">Loading licenses…</Localized>
          )}
        </p>
      ) : (
        <div>
          {entries.map((entry) => (
            <div
              key={`${entry.name}@${entry.version}`}
              className="flex items-baseline gap-2 border-gray-300 border-b sm:gap-4 dark:border-gray-700"
            >
              <details className="min-w-0 flex-1 py-4">
                <summary className="cursor-pointer">
                  <span className="inline-flex max-w-[calc(100%_-_1.25rem)] flex-wrap items-baseline gap-1 sm:gap-2">
                    <span className="min-w-0 font-semibold">
                      {entry.name.split(/(?<=[/-])/).map((part) => (
                        <span key={part}>
                          {part}
                          <wbr />
                        </span>
                      ))}
                    </span>
                    <span className="inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap sm:gap-2">
                      {entry.version && (
                        <span className="text-xs sm:text-sm">
                          {entry.version}
                        </span>
                      )}
                      <span className="rounded-sm border border-gray-300 px-1 py-0.5 text-xs sm:px-1.5 dark:border-gray-700">
                        {entry.identifier}
                      </span>
                    </span>
                  </span>
                </summary>
                <pre
                  lang="en"
                  className="mt-4 whitespace-pre-wrap font-mono text-sm leading-relaxed [overflow-wrap:anywhere]"
                >
                  {entry.text}
                </pre>
              </details>
              <a
                className="shrink-0 whitespace-nowrap text-blue-700 text-sm hover:text-blue-600 sm:text-base dark:text-blue-300 dark:hover:text-blue-400"
                href={entry.github}
              >
                GitHub ↗
              </a>
            </div>
          ))}
        </div>
      )}
      <Button
        className="mx-auto"
        onClick={() => router.push(`/?l=${encodeURIComponent(locale)}`)}
      >
        <Localized id="button-back">Back</Localized>
      </Button>
    </div>
  );
}
