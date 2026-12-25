'use client';

import { Box, Text } from '@chakra-ui/react';

import type { TimezoneMode } from '@/lib/constants';
import type { DonationWarEntry } from '@/lib/journey';
import { formatDonationTime } from '@/lib/timeUtils';
import { useLocaleContext } from '@/providers/LocaleProvider';

interface Props {
  children: React.ReactNode;
  timezoneMode: TimezoneMode;
  war: DonationWarEntry;
}

export function DonationWarCard({ children, timezoneMode, war }: Props) {
  const { resolvedLocale } = useLocaleContext();
  const displayTitle = resolvedLocale === 'JA' ? (war.titleJa ?? war.title) : war.title;

  return (
    <Box data-testid="DonationWarCard" layerStyle="card" my={4}>
      <Text color="fg" mb={1} textStyle="ui">
        {displayTitle}
      </Text>
      <Text mb={3} textStyle="caption">
        {formatDonationTime(war.startTimestamp, timezoneMode, resolvedLocale)} –{' '}
        {formatDonationTime(war.endTimestamp, timezoneMode, resolvedLocale)} {timezoneMode}
      </Text>
      {children}
    </Box>
  );
}
