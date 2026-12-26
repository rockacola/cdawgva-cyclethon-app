'use client';

import { Box, HStack, Link, Stack, Text } from '@chakra-ui/react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';

import { useTranslations } from '@/hooks/useTranslations';
import type { JourneyDay } from '@/lib/journey';
import { useEditionContext } from '@/providers/EditionProvider';
import { useLocaleContext } from '@/providers/LocaleProvider';

interface Props {
  availableDaySlugs: Set<string>;
  days: JourneyDay[];
}

export function DayNav({ availableDaySlugs, days }: Props) {
  const year = useEditionContext();
  const pathname = usePathname();
  const t = useTranslations('dayNav');
  const { resolvedLocale } = useLocaleContext();
  const dateLocale = resolvedLocale === 'JA' ? 'ja-JP' : 'en-US';

  return (
    <Box
      as="nav"
      data-testid="DayNav"
      overflowX={{ base: 'auto', md: 'visible' }}
      position={{ md: 'sticky' }}
      top={{ md: 4 }}
      w={{ base: 'full', md: '44' }}
    >
      {/* Mobile: horizontal scroll */}
      <Stack direction={{ base: 'row', md: 'column' }} gap={1} pb={{ base: 2, md: 0 }}>
        {days.map(({ date, day, slug }) => {
          const href = `/${year}/journey/${slug}`;
          const isActive = pathname === href;
          const hasData = availableDaySlugs.has(slug);

          const dayLabel = t('dayLabel', { day });
          const dateLabel = date.toLocaleDateString(dateLocale, {
            day: 'numeric',
            month: 'short',
            timeZone: 'UTC',
          });

          if (!hasData) {
            return (
              <HStack
                borderRadius="pill"
                cursor="not-allowed"
                gap={3}
                justify="space-between"
                key={slug}
                opacity={0.35}
                px="14px"
                py="6px"
                whiteSpace="nowrap"
              >
                <Text color="fg.muted" textStyle="ui">
                  {dayLabel}
                </Text>
                <Text textStyle="caption">{dateLabel}</Text>
              </HStack>
            );
          }

          return (
            <Link
              _hover={{
                bg: isActive ? 'tint.peach' : 'bg.subtle',
                color: 'fg',
                textDecoration: 'none',
              }}
              asChild
              bg={isActive ? 'tint.peach' : undefined}
              borderRadius="pill"
              color={isActive ? 'fg' : 'fg.muted'}
              display="block"
              key={slug}
              px="14px"
              py="6px"
              transition="background-color .2s ease-out, color .2s ease-out"
              whiteSpace="nowrap"
            >
              <NextLink href={href}>
                <HStack gap={3} justify="space-between">
                  <Text fontWeight={isActive ? 600 : 500} textStyle="ui">
                    {dayLabel}
                  </Text>
                  <Text textStyle="caption">{dateLabel}</Text>
                </HStack>
              </NextLink>
            </Link>
          );
        })}
      </Stack>
    </Box>
  );
}
