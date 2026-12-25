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

  return (
    <Box as="footer" bg="fg" color="bg" data-testid="Footer">
      <PageContainer>
        <Box py={{ base: 10, md: 12 }}>
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 8, md: 10 }}>
            {/* Brand */}
            <Stack gap={3}>
              <Text fontSize="2xl" fontWeight={400} textStyle="heading">
                CDawgVA Cyclethon
              </Text>
              <Text color="fg.subtle" textStyle="labelPlain">
                {t('brandTagline')}
              </Text>
              <Text color="bg" fontSize="xs" lineHeight={1.6} opacity={0.6}>
                {t('brandDescription')}
              </Text>
            </Stack>

            {/* The Cause */}
            <Stack gap={3}>
              <Text color="fg.subtle" textStyle="labelPlain">
                {t('causeHeading')}
              </Text>
              {causeLinks.map(({ href, label }) => (
                <ExternalLink
                  _hover={{ opacity: 1, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                  color="bg"
                  fontSize="sm"
                  href={href}
                  key={label}
                  opacity={0.65}
                  transition="opacity 0.2s ease-out"
                >
                  {label}
                </ExternalLink>
              ))}
            </Stack>

            {/* Site */}
            <Stack gap={3}>
              <Text color="fg.subtle" textStyle="labelPlain">
                {t('siteHeading')}
              </Text>
              {siteLinks.map(({ href, label }) => (
                <Link
                  _hover={{ opacity: 1, textDecoration: 'underline', textUnderlineOffset: '3px' }}
                  asChild
                  color="bg"
                  fontSize="sm"
                  key={label}
                  opacity={0.65}
                  transition="opacity 0.2s ease-out"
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
            <Text color="bg" letterSpacing="wide" opacity={0.4} textStyle="caption">
              {t('disclaimer')}
            </Text>
            <Text color="bg" letterSpacing="wide" opacity={0.4} textStyle="caption">
              v{process.env.APP_VERSION}
            </Text>
          </HStack>
        </Box>
      </PageContainer>
    </Box>
  );
}
