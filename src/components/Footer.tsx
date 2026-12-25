'use client';

import { Box, HStack, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import NextLink from 'next/link';

import { useTranslations } from '@/hooks/useTranslations';
import { MAIN_DONATION_URL } from '@/lib/constants';
import { EDITIONS, getEdition } from '@/lib/editions';
import { useEditionContext } from '@/providers/EditionProvider';

import { PageContainer } from './PageContainer';

interface Props {
  // True on the pages that belong to no edition (landing, about pages): the
  // Site column links to those pages and every edition instead of one year's.
  siteLevel?: boolean;
}

export function Footer({ siteLevel = false }: Props) {
  const year = useEditionContext();
  const t = useTranslations('footer');
  const edition = getEdition(year);
  const isArchivedEdition = edition !== undefined && !edition.isLive;
  // legacy-stats years don't have their own donations/journey/finish-line/about
  // routes yet, so none of the usual Site links or the bottom "about" link
  // resolve.
  const isLegacyStructure = edition?.structure === 'legacy-stats';

  // Site-level pages sit at the root, outside any year.
  const aboutHref = '/about';

  const causeLinks = [
    { external: true, href: 'https://primaryimmune.org', label: t('causeLinkIDF') },
    ...(isArchivedEdition || siteLevel
      ? []
      : [{ external: true, href: MAIN_DONATION_URL, label: t('causeLinkDonate') }]),
  ];

  const pageLinks = [
    { href: aboutHref, label: t('siteLinkAbout') },
    { href: '/about-cyclethon', label: t('siteLinkAboutCyclethon') },
  ];
  const editionLinks = EDITIONS.map((e) => ({ href: `/${e.year}`, label: String(e.year) }));

  const siteLinks = siteLevel
    ? [...pageLinks, ...editionLinks]
    : isLegacyStructure
      ? [...pageLinks, { href: '/', label: t('siteLinkEditions') }]
      : [
          { href: `/${year}/donations/live`, label: t('siteLinkLiveDonations') },
          { href: `/${year}/donations/search`, label: t('siteLinkSearch') },
          { href: `/${year}/journey`, label: t('siteLinkJourney') },
          { href: `/${year}/finish-line`, label: t('siteLinkFinishLine') },
          ...pageLinks,
          { href: '/', label: t('siteLinkEditions') },
        ];

  return (
    <Box as="footer" bg="fg" color="bg">
      <PageContainer>
        <Box py={{ base: 10, md: 12 }}>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 8, md: 10 }}>
            {/* Brand */}
            <Stack gap={3}>
              <Text fontFamily="heading" fontSize="2xl" fontWeight={400} letterSpacing="-0.02em">
                CDawgVA Cyclethon
              </Text>
              <Text
                color="fg.subtle"
                fontFamily="mono"
                fontSize="sm"
                letterSpacing="widest"
                textTransform="uppercase"
              >
                {t('brandTagline')}
              </Text>
              <Text color="bg" fontSize="xs" lineHeight={1.6} opacity={0.6}>
                {t('brandDescription')}
              </Text>
            </Stack>

            {/* The Cause */}
            <Stack gap={3}>
              <Text
                color="fg.subtle"
                fontFamily="mono"
                fontSize="sm"
                letterSpacing="widest"
                textTransform="uppercase"
              >
                {t('causeHeading')}
              </Text>
              {causeLinks.map(({ href, label, external }) => (
                <Link
                  _hover={{ color: 'bg', textDecoration: 'none' }}
                  color="bg"
                  fontSize="sm"
                  href={href}
                  key={label}
                  opacity={0.65}
                  rel={external ? 'noopener noreferrer' : undefined}
                  target={external ? '_blank' : undefined}
                >
                  {label}
                </Link>
              ))}
            </Stack>

            {/* Site */}
            <Stack gap={3}>
              <Text
                color="fg.subtle"
                fontFamily="mono"
                fontSize="sm"
                letterSpacing="widest"
                textTransform="uppercase"
              >
                {t('siteHeading')}
              </Text>
              {siteLinks.map(({ href, label }) => (
                <Link
                  _hover={{ color: 'bg', textDecoration: 'none' }}
                  asChild
                  color="bg"
                  fontSize="sm"
                  key={label}
                  opacity={0.65}
                >
                  <NextLink href={href}>{label}</NextLink>
                </Link>
              ))}
            </Stack>
          </SimpleGrid>

          {/* Bottom rule */}
          <HStack
            borderTopColor="fg.subtle"
            borderTopWidth="1px"
            justify="space-between"
            mt={{ base: 8, md: 10 }}
            pt={4}
          >
            <Text color="bg" fontFamily="mono" fontSize="sm" letterSpacing="wide" opacity={0.4}>
              {t('disclaimer')}
            </Text>
            <Text color="bg" fontFamily="mono" fontSize="sm" letterSpacing="wide" opacity={0.4}>
              v{process.env.APP_VERSION}
            </Text>
          </HStack>
        </Box>
      </PageContainer>
    </Box>
  );
}
