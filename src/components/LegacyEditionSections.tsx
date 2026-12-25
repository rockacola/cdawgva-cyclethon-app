'use client';

import { Box, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Image from 'next/image';

import { ExternalLink } from '@/components/ExternalLink';
import { DayMapEmbed } from '@/components/journey/DayMapEmbed';
import { useTranslations } from '@/hooks/useTranslations';
import type { LegacyEditionContent } from '@/lib/editionContent';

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

interface Props {
  content: LegacyEditionContent;
}

export function LegacyEditionSections({ content }: Props) {
  const t = useTranslations('legacyEdition');

  return (
    <Stack data-testid="LegacyEditionSections" gap={{ base: 8, md: 10 }} mt={{ base: 8, md: 10 }}>
      {content.mapEmbedUrl ? (
        <Box>
          <SectionHeading>{t('routeMapHeading')}</SectionHeading>
          <DayMapEmbed embedUrl={content.mapEmbedUrl} title={t('routeMapHeading')} />
        </Box>
      ) : null}

      {content.newsLinks && content.newsLinks.length > 0 ? (
        <Box>
          <SectionHeading>{t('newsHeading')}</SectionHeading>
          <Stack gap={1}>
            {content.newsLinks.map((link) => (
              <ExternalLink href={link.url} key={link.url}>
                {link.title}
              </ExternalLink>
            ))}
          </Stack>
        </Box>
      ) : null}

      {content.highlights && content.highlights.length > 0 ? (
        <Box>
          <SectionHeading>{t('highlightsHeading')}</SectionHeading>
          <Stack gap={2}>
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
