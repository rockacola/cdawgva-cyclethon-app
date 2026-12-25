'use client';

import { Badge, Box, HStack, Heading, Link, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import NextLink from 'next/link';

import { PageContainer } from '@/components/PageContainer';
import { PageHeader } from '@/components/PageHeader';
import { useTranslations } from '@/hooks/useTranslations';
import { EDITIONS } from '@/lib/editions';

// Placeholder landing page. Lists every edition so each page is reachable.
export function LandingContent() {
  const t = useTranslations('landing');
  const newest = EDITIONS[EDITIONS.length - 1];

  return (
    <PageContainer>
      <PageHeader>
        <Stack gap={3}>
          <Heading fontFamily="heading" fontSize={{ base: '3xl', md: '5xl' }} fontWeight={400}>
            {t('title')}
          </Heading>
          <Text color="fg.muted" maxW="2xl">
            {t('lead')}
          </Text>
          <Text color="fg.subtle" fontSize="sm">
            {t('placeholderNote')}
          </Text>
        </Stack>
      </PageHeader>

      <Box py={{ base: 8, md: 10 }}>
        <Text
          color="fg.subtle"
          fontFamily="mono"
          fontSize="sm"
          letterSpacing="widest"
          mb={4}
          textTransform="uppercase"
        >
          {t('editionsHeading')}
        </Text>
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} gap={4}>
          {[...EDITIONS].reverse().map((edition) => (
            <Link
              _hover={{ borderColor: 'accent', textDecoration: 'none' }}
              asChild
              borderColor="border"
              borderWidth="1px"
              key={edition.year}
              p={5}
            >
              <NextLink href={`/${edition.year}`}>
                <Stack gap={1}>
                  <HStack justify="space-between">
                    <Text fontFamily="heading" fontSize="2xl">
                      {t('editionTitle', { editionNumber: edition.editionNumber })}
                    </Text>
                    {edition.year === newest.year ? <Badge>{t('latestBadge')}</Badge> : null}
                  </HStack>
                  <Text color="fg.muted" fontSize="sm">
                    {t('editionMeta', { dayCount: edition.dayCount, year: edition.year })}
                  </Text>
                </Stack>
              </NextLink>
            </Link>
          ))}
        </SimpleGrid>
      </Box>
    </PageContainer>
  );
}
