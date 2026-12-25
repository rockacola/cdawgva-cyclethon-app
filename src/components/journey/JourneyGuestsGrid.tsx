'use client';

import { Box, SimpleGrid, Text } from '@chakra-ui/react';
import { useMemo } from 'react';

import { AvatarImage } from '@/components/AvatarImage';
import { useTranslations } from '@/hooks/useTranslations';
import type { GuestCyclist } from '@/lib/journey';
import { journeyData } from '@/lib/journey-data';
import { useLocaleContext } from '@/providers/LocaleProvider';

const PLACEHOLDER_IMAGE = '/images/2026/placeholder-avatar.svg';

interface Props {
  guests: GuestCyclist[];
}

function computeGuestDays(): Map<string, number> {
  const map = new Map<string, number>();
  for (const day of journeyData) {
    for (const guest of day.guests ?? []) {
      map.set(guest.handler, (map.get(guest.handler) ?? 0) + 1);
    }
  }
  return map;
}

export function JourneyGuestsGrid({ guests }: Props) {
  const t = useTranslations('journey');
  const { resolvedLocale } = useLocaleContext();
  const guestDays = useMemo(() => computeGuestDays(), []);

  return (
    <SimpleGrid columns={{ base: 2, md: 3 }} data-testid="JourneyGuestsGrid" gap={4}>
      {guests.map((guest) => {
        const displayName = resolvedLocale === 'JA' ? (guest.nameJa ?? guest.name) : guest.name;
        const days = guestDays.get(guest.handler) ?? 1;

        return (
          <Box key={guest.handler} layerStyle="card">
            <Box mb={3}>
              <AvatarImage alt={displayName} src={guest.imageUrl ?? PLACEHOLDER_IMAGE} />
            </Box>

            <Text fontSize={{ base: '18px', md: '22px' }} textStyle="heading">
              {displayName}
            </Text>
            <Text color="fg.subtle" mt={0.5} textStyle="caption">
              @{guest.handler}
            </Text>

            <Box mt={2}>
              <Box
                bg="bg.muted"
                borderRadius="pill"
                display="inline-block"
                px={3}
                py={1}
                textStyle="caption"
              >
                {days === 1
                  ? t('guestDayLabel', { count: days })
                  : t('guestDaysLabel', { count: days })}
              </Box>
            </Box>
          </Box>
        );
      })}
    </SimpleGrid>
  );
}
