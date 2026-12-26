'use client';

import { Box, SimpleGrid, Text } from '@chakra-ui/react';
import { Activity, Droplets, Hash, Heart, MessageSquare, Tv } from 'lucide-react';
import type { ReactNode } from 'react';

import { FlatCard } from '@/components/FlatCard';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { useTranslations } from '@/hooks/useTranslations';

interface Source {
  detailKey: string;
  href?: string;
  icon: ReactNode;
  linkKey?: string;
  nameKey: string;
}

const SOURCES: Source[] = [
  {
    detailKey: 'sourceTiltifyDetail',
    icon: <Activity size={14} />,
    nameKey: 'sourceTiltifyName',
  },
  {
    detailKey: 'sourceRedditDetail',
    href: 'https://old.reddit.com/r/CDawgVA/',
    icon: <MessageSquare size={14} />,
    linkKey: 'sourceRedditLink',
    nameKey: 'sourceRedditName',
  },
  {
    detailKey: 'sourceDiscordDetail',
    href: 'https://discord.com/invite/cdawgva',
    icon: <Hash size={14} />,
    linkKey: 'sourceDiscordLink',
    nameKey: 'sourceDiscordName',
  },
];

interface SupportLink {
  bodyKey: string;
  href: string;
  icon: ReactNode;
  labelKey: string;
  titleKey: string;
}

const SUPPORT_LINKS: SupportLink[] = [
  {
    bodyKey: 'donateBody',
    href: 'https://tiltify.com/@cdawgva/cyclethon-5',
    icon: <Heart size={14} />,
    labelKey: 'donateLink',
    titleKey: 'donateTitle',
  },
  {
    bodyKey: 'plasmaBody',
    href: 'https://www.idfa.org.au/plasma-awareness/',
    icon: <Droplets size={14} />,
    labelKey: 'plasmaLink',
    titleKey: 'plasmaTitle',
  },
  {
    bodyKey: 'spreadBody',
    href: 'https://www.twitch.tv/cdawg',
    icon: <Tv size={14} />,
    labelKey: 'spreadLink',
    titleKey: 'spreadTitle',
  },
];

export function AboutContent() {
  const t = useTranslations('about');

  return (
    <Box data-testid="AboutContent">
      {/* Page header */}
      <PageHeader>
        <Text as="h1" textStyle="label">
          {t('sectionLabel')}
        </Text>
        <Text maxW="2xl" mt={5} textStyle="body">
          {t('intro1')}
        </Text>
        <Text maxW="2xl" mt={3} textStyle="body">
          {t('intro2')}
        </Text>
      </PageHeader>

      {/* Data sources */}
      <Section label={t('dataSourcesLabel')}>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={2}>
          {SOURCES.map(({ nameKey, detailKey, href, linkKey, icon }) => (
            <FlatCard
              body={t(detailKey)}
              href={href}
              icon={icon}
              key={nameKey}
              label={linkKey ? t(linkKey) : undefined}
              tint="info"
              title={t(nameKey)}
            />
          ))}
        </SimpleGrid>
      </Section>

      {/* How to support */}
      <Section label={t('supportLabel')}>
        <Text mb={5} textStyle="body">
          {t('supportIntro')}
        </Text>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={2}>
          {SUPPORT_LINKS.map(({ titleKey, bodyKey, href, labelKey, icon }) => (
            <FlatCard
              body={t(bodyKey)}
              href={href}
              icon={icon}
              key={titleKey}
              label={t(labelKey)}
              tint="action"
              title={t(titleKey)}
            />
          ))}
        </SimpleGrid>
      </Section>
    </Box>
  );
}
