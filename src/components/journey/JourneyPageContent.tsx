'use client';

import { Box, Link, SimpleGrid, Text } from '@chakra-ui/react';
import { Flag } from 'lucide-react';
import NextLink from 'next/link';

import { DailyDonationsChart } from '@/components/DailyDonationsChart';
import { PageHeader } from '@/components/PageHeader';
import { useTranslations } from '@/hooks/useTranslations';
import type { GuestCyclist } from '@/lib/journey';
import { KCAL_TO_KJ, KM_TO_MI, formatMinutesToCyclingTime } from '@/lib/unitConversions';
import { useEditionContext } from '@/providers/EditionProvider';

import { SectionLabel } from '../SectionLabel';

import { DayMapEmbed } from './DayMapEmbed';
import { DonationWarsSummary } from './DonationWarsSummary';
import { JourneyGuestsGrid } from './JourneyGuestsGrid';

const OVERVIEW_MAP_EMBED_URL =
  'https://www.google.com/maps/d/embed?mid=1yhO-VfPdYFitzpPWUrikoz_GpB5Z710';

interface Props {
  guests: GuestCyclist[];
  totalCaloriesBurnt: number;
  totalDistanceKm: number;
  totalTimeCycling: number;
}

interface StatCellProps {
  label: string;
  sub?: string;
  value: string;
  // Spans both columns on mobile, for a lone last card.
  wide?: boolean;
}

function StatCell({ label, sub, value, wide = false }: StatCellProps) {
  return (
    <Box gridColumn={wide ? { base: 'span 2', md: 'auto' } : undefined} layerStyle="cardTint">
      <Text textStyle="caption">{label}</Text>
      <Text fontSize={{ base: '20px', md: '32px' }} mt={1} textStyle="headingTight">
        <Text as="span" textStyle="numeric">
          {value}
        </Text>
      </Text>
      {sub ? (
        <Text mt={1} textStyle="caption">
          {sub}
        </Text>
      ) : null}
    </Box>
  );
}

export function JourneyPageContent({
  guests,
  totalCaloriesBurnt,
  totalDistanceKm,
  totalTimeCycling,
}: Props) {
  const year = useEditionContext();
  const t = useTranslations('journey');
  const tHeader = useTranslations('header');

  const distanceMi = (totalDistanceKm * KM_TO_MI).toFixed(0);
  const kJ = Math.round(totalCaloriesBurnt * KCAL_TO_KJ).toLocaleString();

  return (
    <Box data-testid="JourneyPageContent">
      {/* ── Page header ───────────────────────────── */}
      <PageHeader bare>
        <Text mb={4} textStyle="label">
          {t('sectionLabel')}
        </Text>

        <Text as="h1" fontSize={{ base: '4xl', md: '7xl' }} textStyle="display">
          {t('headline')}
          <br />
          <Box as="em" color="accent.fg" fontStyle="normal">
            {totalDistanceKm.toFixed(0)} km
          </Box>
          {t('headlineKmSuffix')}
        </Text>

        <Text maxW="2xl" mt={5} textStyle="body">
          {t('description')}
        </Text>

        <Link
          _hover={{ opacity: 0.88, textDecoration: 'none' }}
          alignItems="center"
          asChild
          bg="ink"
          borderRadius="pill"
          color="bg"
          display="inline-flex"
          gap={2}
          mt={6}
          px={5}
          py="10px"
          textStyle="ui"
          transition="opacity .2s ease-out"
        >
          <NextLink href={`/${year}/finish-line`}>
            <Flag size={12} />
            {tHeader('finishLine')}
          </NextLink>
        </Link>
      </PageHeader>

      {/* ── 01 / Ride totals ──────────────────────── */}
      <Box py={{ base: 8, md: 10 }}>
        <SectionLabel>{t('sectionRideTotals')}</SectionLabel>
        <SimpleGrid columns={{ base: 2, md: 3 }} gap={4}>
          <StatCell
            label={t('totalDistance')}
            sub={`≈ ${distanceMi} mi`}
            value={`${totalDistanceKm.toFixed(0)} km`}
          />
          <StatCell
            label={t('totalCyclingTime')}
            value={formatMinutesToCyclingTime(totalTimeCycling)}
          />
          <StatCell
            label={t('totalCaloriesBurnt')}
            sub={`≈ ${kJ} kJ`}
            value={`${totalCaloriesBurnt.toLocaleString()} kcal`}
            wide
          />
        </SimpleGrid>
      </Box>

      {/* ── 02 / Guest cyclists ───────────────────── */}
      {guests.length > 0 && (
        <Box py={{ base: 8, md: 10 }}>
          <SectionLabel>{t('sectionGuestCyclists')}</SectionLabel>
          <JourneyGuestsGrid guests={guests} />
        </Box>
      )}

      {/* ── 03 / Overview map ─────────────────────── */}
      <Box py={{ base: 8, md: 10 }}>
        <SectionLabel>{t('sectionOverviewMap')}</SectionLabel>
        <DayMapEmbed embedUrl={OVERVIEW_MAP_EMBED_URL} title={t('overviewMapTitle')} />
      </Box>

      {/* ── 04 / Donation curve ───────────────────── */}
      <Box py={{ base: 8, md: 10 }}>
        <SectionLabel>{t('sectionDonationCurve')}</SectionLabel>
        <Box background="tint.card" borderRadius="card" p={{ base: 3, md: 4 }}>
          <DailyDonationsChart />
        </Box>
      </Box>

      {/* ── 05 / Donation wars ────────────────────── */}
      <Box py={{ base: 8, md: 10 }}>
        <SectionLabel>{t('sectionDonationWars')}</SectionLabel>
        <Text maxW="lg" mb={5} textStyle="body">
          {t('donationWarsDescription')}
        </Text>
        <DonationWarsSummary />
      </Box>
    </Box>
  );
}
