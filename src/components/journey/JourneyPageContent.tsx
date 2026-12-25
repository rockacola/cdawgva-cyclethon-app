'use client';

import type { BoxProps } from '@chakra-ui/react';
import { Box, Flex, Grid, Link, Text } from '@chakra-ui/react';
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
  borderLeftWidth?: BoxProps['borderLeftWidth'];
  borderRightWidth?: BoxProps['borderRightWidth'];
  label: string;
  sub?: string;
  value: string;
}

function StatCell({ borderLeftWidth, borderRightWidth, label, sub, value }: StatCellProps) {
  return (
    <Box
      borderColor="border"
      borderLeftWidth={borderLeftWidth}
      borderRightWidth={borderRightWidth}
      p={5}
    >
      <Text textStyle="labelMuted">{label}</Text>
      <Text fontSize="3xl" fontVariantNumeric="tabular-nums" mt={1} textStyle="title">
        {value}
      </Text>
      {sub ? (
        <Text color="fg.subtle" mt={1} textStyle="caption">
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
        <Flex align="center" gap={3} mb={4}>
          <Box bg="accent" flexShrink={0} h="1px" w={5} />
          <Text textStyle="label">{t('sectionLabel')}</Text>
        </Flex>

        <Text as="h1" fontSize={{ base: '4xl', md: '7xl' }} textStyle="display">
          {t('headline')}
          <br />
          <Box as="em" color="accent.fg" fontStyle="italic">
            {totalDistanceKm.toFixed(0)} km
          </Box>
          {t('headlineKmSuffix')}
        </Text>

        <Text
          color="fg.muted"
          fontSize={{ base: 'md', md: 'lg' }}
          lineHeight={1.55}
          maxW="2xl"
          mt={5}
        >
          {t('description')}
        </Text>

        <Link
          _hover={{ bg: 'accent', textDecoration: 'none' }}
          alignItems="center"
          asChild
          bg="fg"
          borderRadius="badge"
          color="bg"
          display="inline-flex"
          gap={1.5}
          mt={6}
          px={3}
          py={1.5}
          textStyle="labelPlain"
          transition="background 0.15s"
        >
          <NextLink href={`/${year}/finish-line`}>
            <Flag size={12} />
            {tHeader('finishLine')}
          </NextLink>
        </Link>
      </PageHeader>

      {/* ── 01 / Ride totals ──────────────────────── */}
      <Box borderBottomWidth="1px" borderColor="border" py={8}>
        <SectionLabel>{t('sectionRideTotals')}</SectionLabel>
        <Grid
          borderColor="border"
          borderWidth="1px"
          gridTemplateColumns={{ base: '1fr 1fr', md: 'repeat(3, 1fr)' }}
        >
          <StatCell
            label={t('totalDistance')}
            sub={`≈ ${distanceMi} mi`}
            value={`${totalDistanceKm.toFixed(0)} km`}
          />
          <StatCell
            borderLeftWidth="1px"
            label={t('totalCyclingTime')}
            value={formatMinutesToCyclingTime(totalTimeCycling)}
          />
          <StatCell
            borderLeftWidth={{ base: 0, md: '1px' }}
            borderRightWidth={{ base: '1px', md: 0 }}
            label={t('totalCaloriesBurnt')}
            sub={`≈ ${kJ} kJ`}
            value={`${totalCaloriesBurnt.toLocaleString()} kcal`}
          />
        </Grid>
      </Box>

      {/* ── 02 / Guest cyclists ───────────────────── */}
      {guests.length > 0 && (
        <Box borderBottomWidth="1px" borderColor="border" py={8}>
          <SectionLabel>{t('sectionGuestCyclists')}</SectionLabel>
          <JourneyGuestsGrid guests={guests} />
        </Box>
      )}

      {/* ── 03 / Overview map ─────────────────────── */}
      <Box borderBottomWidth="1px" borderColor="border" py={8}>
        <SectionLabel>{t('sectionOverviewMap')}</SectionLabel>
        <DayMapEmbed embedUrl={OVERVIEW_MAP_EMBED_URL} title={t('overviewMapTitle')} />
      </Box>

      {/* ── 04 / Donation curve ───────────────────── */}
      <Box borderBottomWidth="1px" borderColor="border" py={8}>
        <SectionLabel>{t('sectionDonationCurve')}</SectionLabel>
        <DailyDonationsChart />
      </Box>

      {/* ── 05 / Donation wars ────────────────────── */}
      <Box py={8}>
        <SectionLabel>{t('sectionDonationWars')}</SectionLabel>
        <Text color="fg.muted" fontSize="sm" lineHeight={1.6} maxW="lg" mb={5}>
          {t('donationWarsDescription')}
        </Text>
        <DonationWarsSummary />
      </Box>
    </Box>
  );
}
