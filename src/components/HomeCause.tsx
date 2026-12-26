'use client';

import { Box, Grid, HStack, Stack, Text } from '@chakra-ui/react';
import Image from 'next/image';

import { ExternalLink } from '@/components/ExternalLink';
import { useTranslations } from '@/hooks/useTranslations';

export function HomeCause() {
  const t = useTranslations('homeCause');

  return (
    <Grid
      alignItems="start"
      columnGap={{ base: 0, md: 14 }}
      data-testid="HomeCause"
      rowGap={8}
      templateColumns={{ base: '1fr', md: '1.2fr 1fr' }}
    >
      <Stack gap={5}>
        <Text as="h2" color="band.contrast" textStyle="title">
          {t('heading')}
        </Text>
        <Text color="band.contrast" textStyle="bodyPlain">
          {t('body1')}
        </Text>
        <Text color="band.contrast" textStyle="bodyPlain">
          {t('body2')}
        </Text>
        <HStack gap={6} mt={1}>
          <ExternalLink
            borderBottomWidth="1px"
            borderColor="band.contrast"
            color="band.contrast"
            fontSize="sm"
            href="https://primaryimmune.org/get-involved"
            textDecoration="none"
          >
            {t('learnMore')}
          </ExternalLink>
          <ExternalLink
            color="band.contrast"
            fontSize="sm"
            href="https://primaryimmune.org/get-involved/raise-awareness-and-funds-idf/diy-gaming"
            textDecoration="none"
          >
            {t('ironmouseStory')}
          </ExternalLink>
        </HStack>
      </Stack>
      <Box aspectRatio={1 / 1} borderRadius="media" overflow="hidden" position="relative">
        <Image
          alt="The Cause"
          fill
          src="/images/2026/cyclethon-4-4.jpg"
          style={{ objectFit: 'cover' }}
        />
      </Box>
    </Grid>
  );
}
