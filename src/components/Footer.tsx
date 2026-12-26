'use client';

import { Box, HStack, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import NextLink from 'next/link';

import { ExternalLink } from '@/components/ExternalLink';
import { useTranslations } from '@/hooks/useTranslations';
import { MAIN_DONATION_URL } from '@/lib/constants';
import { CURRENT_EDITION, EDITIONS } from '@/lib/editions';

import { PageContainer } from './PageContainer';

export function Footer() {
  const t = useTranslations('footer');
  const tl = useTranslations('editions');
  // The donate link only makes sense while a campaign is running.
  const hasLiveEdition = EDITIONS.some((edition) => edition.isLive);

  const causeLinks = [
    { href: 'https://primaryimmune.org', label: t('causeLinkIDF') },
    {
      href: 'https://primaryimmune.org/get-involved/raise-awareness-and-funds-idf/diy-gaming',
      label: t('causeLinkIronmouse'),
    },
    ...(hasLiveEdition ? [{ href: MAIN_DONATION_URL, label: t('causeLinkDonate') }] : []),
  ];

  // The newest edition (the live one, or the latest if none is live).
  const siteLinks = [
    {
      href: `/${CURRENT_EDITION.year}`,
      label: `${CURRENT_EDITION.year} ${tl('title', { editionNumber: CURRENT_EDITION.editionNumber })}`,
    },
    { href: '/about-cyclethon', label: t('siteLinkAboutCyclethon') },
    { href: '/about-site', label: t('siteLinkAbout') },
  ];

  const linkProps = {
    _hover: { color: 'fg', textDecoration: 'underline', textUnderlineOffset: '3px' },
    color: 'fg.muted',
    textStyle: 'plain',
    transition: 'color .2s ease-out',
  } as const;

  return (
    <Box as="footer" bg="bg.subtle" borderColor="border" borderTopWidth="1px" data-testid="Footer">
      <PageContainer>
        <Box py={{ base: 12, md: 16 }}>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 8, md: 10 }}>
            {/* Brand */}
            <Stack gap={3}>
              <Text textStyle="heading">CDawgVA Cyclethon</Text>
              <Text textStyle="caption">{t('brandTagline')}</Text>
              <Text lineHeight={1.6} textStyle="caption">
                {t('brandDescription')}
              </Text>
            </Stack>

            {/* The Cause */}
            <Stack gap={3}>
              <Text color="fg" textStyle="labelPlain">
                {t('causeHeading')}
              </Text>
              {causeLinks.map(({ href, label }) => (
                <ExternalLink fontSize="sm" href={href} key={label} {...linkProps}>
                  {label}
                </ExternalLink>
              ))}
            </Stack>

            {/* Site */}
            <Stack gap={3}>
              <Text color="fg" textStyle="labelPlain">
                {t('siteHeading')}
              </Text>
              {siteLinks.map(({ href, label }) => (
                <Link asChild fontSize="sm" key={label} {...linkProps}>
                  <NextLink href={href}>{label}</NextLink>
                </Link>
              ))}
            </Stack>
          </SimpleGrid>

          {/* Bottom row */}
          <HStack borderTopWidth="1px" justify="space-between" mt={{ base: 8, md: 10 }} pt={4}>
            <Text textStyle="caption">{t('disclaimer')}</Text>
            <Text textStyle="caption">v{process.env.APP_VERSION}</Text>
          </HStack>
        </Box>
      </PageContainer>
    </Box>
  );
}
