'use client';

import { Box, Heading, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Image from 'next/image';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import { DonationProgressBar } from '@/components/DonationProgressBar';
import { useColorModeValue } from '@/components/ui/color-mode';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useTranslations } from '@/hooks/useTranslations';
import { cyclethonHistory } from '@/lib/cyclethonHistory';
import { getDailyCumulativeUSD } from '@/lib/donationUtils';
import type { LegacyEditionContent } from '@/lib/editionContent';
import type { Edition } from '@/lib/editions';
import type { CampaignFact, DonationsStats } from '@/lib/types';

interface Props {
  content: LegacyEditionContent;
  edition: Edition;
  stats: DonationsStats;
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <Heading
      color="fg.subtle"
      fontFamily="mono"
      fontSize="sm"
      letterSpacing="widest"
      mb={3}
      textTransform="uppercase"
    >
      {children}
    </Heading>
  );
}

export function LegacyEditionOverview({ content, edition, stats }: Props) {
  const t = useTranslations('legacyEdition');
  const currencyPrefix = useCurrencyPrefix();
  const seriesColor = cyclethonHistory.find((series) => series.year === edition.year)?.color;
  const lineColor = useColorModeValue(seriesColor ?? '#d94a1f', seriesColor ?? '#e8633a');
  const gridColor = useColorModeValue('rgba(0,0,0,0.07)', 'rgba(255,255,255,0.07)');

  const fact: CampaignFact | null = stats.campaign
    ? {
        currency: stats.campaign.amount_raised_currency,
        goal_cent: stats.campaign.goal_cent,
        total_amount_raised_cent: stats.campaign.amount_raised_cent,
      }
    : null;

  const chartData = getDailyCumulativeUSD(stats);

  return (
    <Stack gap={{ base: 8, md: 10 }} py={{ base: 8, md: 12 }}>
      <Heading fontSize={{ base: '2xl', md: '3xl' }} fontWeight={400}>
        {t('title', { editionNumber: edition.editionNumber, year: edition.year })}
      </Heading>

      <Box borderRadius="2px" borderWidth="1px" p={{ base: 4, md: 6 }}>
        <DonationProgressBar fact={fact} />
      </Box>

      {chartData.length > 0 ? (
        <Box>
          <SectionHeading>{t('chartHeading')}</SectionHeading>
          <Box h={220}>
            <ResponsiveContainer height="100%" width="100%">
              <LineChart data={chartData} margin={{ bottom: 0, left: 0, right: 0, top: 8 }}>
                <XAxis dataKey="date" hide />
                <YAxis hide />
                <Tooltip
                  formatter={(value) => [
                    `${currencyPrefix}${Number(value).toLocaleString('en-US')}`,
                    t('raisedHeading'),
                  ]}
                />
                <Line
                  dataKey="cumulative"
                  dot={false}
                  stroke={lineColor}
                  strokeWidth={2}
                  type="monotone"
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Box>
      ) : null}

      {content.recapVideoUrl ? (
        <Box>
          <SectionHeading>{t('recapVideoHeading')}</SectionHeading>
          <Link href={content.recapVideoUrl} rel="noopener noreferrer" target="_blank">
            {content.recapVideoUrl}
          </Link>
        </Box>
      ) : null}

      {content.routeMapImageSrc ? (
        <Box>
          <SectionHeading>{t('routeMapHeading')}</SectionHeading>
          <Box
            aspectRatio={16 / 9}
            borderRadius="2px"
            overflow="hidden"
            position="relative"
            w="100%"
          >
            <Image
              alt={t('routeMapHeading')}
              fill
              src={content.routeMapImageSrc}
              style={{ objectFit: 'cover' }}
            />
          </Box>
        </Box>
      ) : null}

      {content.newsLinks && content.newsLinks.length > 0 ? (
        <Box>
          <SectionHeading>{t('newsHeading')}</SectionHeading>
          <Stack gap={1}>
            {content.newsLinks.map((link) => (
              <Link href={link.url} key={link.url} rel="noopener noreferrer" target="_blank">
                {link.title}
              </Link>
            ))}
          </Stack>
        </Box>
      ) : null}

      {content.highlights && content.highlights.length > 0 ? (
        <Box>
          <SectionHeading>{t('highlightsHeading')}</SectionHeading>
          <Stack borderColor={gridColor} gap={2}>
            {content.highlights.map((highlight) => (
              <Text key={highlight.day}>
                <Text as="span" color="fg.subtle" fontFamily="mono">
                  {highlight.day}
                </Text>{' '}
                {highlight.text}
              </Text>
            ))}
          </Stack>
        </Box>
      ) : null}

      {content.photos && content.photos.length > 0 ? (
        <Box>
          <SectionHeading>{t('photosHeading')}</SectionHeading>
          <SimpleGrid columns={{ base: 2, md: 4 }} gap={3}>
            {content.photos.map((src) => (
              <Box
                aspectRatio={1}
                borderRadius="2px"
                key={src}
                overflow="hidden"
                position="relative"
              >
                <Image alt="" fill src={src} style={{ objectFit: 'cover' }} />
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      ) : null}
    </Stack>
  );
}
