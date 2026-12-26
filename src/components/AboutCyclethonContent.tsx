'use client';

import { Box, Flex, Grid, Text } from '@chakra-ui/react';

import { CyclethonGrowthChart } from '@/components/CyclethonGrowthChart';
import { DonateLinkButton } from '@/components/DonateLinkButton';
import type { Edition } from '@/components/EditionsByRaiseChart';
import { EditionsByRaiseChart } from '@/components/EditionsByRaiseChart';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { SectionLabel } from '@/components/SectionLabel';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useTranslations } from '@/hooks/useTranslations';
import { cyclethonHistory } from '@/lib/cyclethonHistory';

const EDITION_META = [
  { distanceKm: 750, edition: '1', route: 'Wakkanai → Hakodate', routeJa: '稚内 → 函館' },
  { distanceKm: 850, edition: '2', route: 'Fukuoka → Kitakyushu', routeJa: '福岡 → 北九州' },
  { distanceKm: 1200, edition: '3', route: 'Shimonoseki → Tokyo', routeJa: '下関 → 東京' },
  { distanceKm: 1300, edition: '4', route: 'Cape Nosappu → Tokyo', routeJa: '納沙布岬 → 東京' },
  { distanceKm: 1200, edition: '5', route: 'Cape Oma → Osaka', routeJa: '大間 → 大阪' },
];

const EDITIONS: Edition[] = cyclethonHistory.map((series, i) => {
  const nonNull = series.dailyTotals.filter((v): v is number => v !== null);
  return {
    days: nonNull.length,
    edition: EDITION_META[i].edition,
    raised: nonNull[nonNull.length - 1] ?? 0,
    route: EDITION_META[i].route,
    routeJa: EDITION_META[i].routeJa,
    year: series.year,
  };
});

const LIFETIME = 5_000_000;

function fmtShort(n: number, currencyPrefix: string): string {
  if (n >= 1_000_000) {
    return `${currencyPrefix}${(n / 1_000_000).toFixed(1)}M`;
  }
  if (n >= 1_000) {
    return `${currencyPrefix}${Math.round(n / 1_000)}k`;
  }
  return `${currencyPrefix}${n}`;
}

export function AboutCyclethonContent() {
  const t = useTranslations('aboutCyclethon');
  const currencyPrefix = useCurrencyPrefix();

  return (
    <Box data-testid="AboutCyclethonContent" display="contents">
      {/* ── Page header ───────────────────────────── */}
      <PageHeader>
        <Text as="h1" textStyle="label">
          {t('sectionLabel')}
        </Text>

        <Text maxW="2xl" mt={5} textStyle="body">
          {t('headerDescription')}
        </Text>

        <Flex flexWrap="wrap" gap={{ base: 4, md: 8 }} mt={6}>
          {[
            t('metaFounded'),
            t('metaPartner'),
            t('metaLifetime', { amount: fmtShort(LIFETIME, currencyPrefix) }),
          ].map((item) => (
            <Text color="fg.subtle" key={item} textStyle="caption">
              {item}
            </Text>
          ))}
        </Flex>
      </PageHeader>

      {/* ── Story block ───────────────────────────── */}
      <Section>
        <Grid gap={{ base: 8, md: 16 }} templateColumns={{ base: '1fr', md: '1fr 1fr' }}>
          {/* Quote */}
          <Box>
            <Text color="fg" textStyle="title">
              {t('quote')}
            </Text>
          </Box>

          {/* Prose */}
          <Box textStyle="body">
            <Text mt={0}>{t('intro')}</Text>
            <Text mt={4}>{t('cause')}</Text>
            <Text mt={4}>{t('recognition')}</Text>
          </Box>
        </Grid>
      </Section>

      {/* ── Editions · by raise ───────────────────── */}
      <Section label={t('sectionEditions')} tone="subtle">
        <EditionsByRaiseChart currencyPrefix={currencyPrefix} editions={EDITIONS} />
      </Section>

      {/* ── Growth chart ─────────────────────────── */}
      <Section label={t('sectionCumulative')}>
        <CyclethonGrowthChart />
      </Section>

      {/* ── The charity ───────────────────────────── */}
      <Section tone="band">
        <Grid gap={{ base: 8, md: 16 }} templateColumns={{ base: '1fr', md: '1fr 1.3fr' }}>
          <Box>
            <SectionLabel color="band.contrast">{t('sectionCharity')}</SectionLabel>
            <Text as="h2" color="band.contrast" textStyle="title">
              {t('charityName')}
            </Text>
            <Text color="band.contrast" mt={3} textStyle="captionPlain">
              {t('charityUrl')}
            </Text>
          </Box>

          <Box color="band.contrast" textStyle="bodyPlain">
            <Text>{t('charityBody1')}</Text>
            <Text mt={4}>{t('charityBody2')}</Text>
            <DonateLinkButton inverse mt={5} />
          </Box>
        </Grid>
      </Section>
    </Box>
  );
}
