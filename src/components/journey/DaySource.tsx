'use client';

import { Box, HStack, Stack, Text } from '@chakra-ui/react';
import { MessageSquare } from 'lucide-react';

import { ExternalLink } from '@/components/ExternalLink';
import { useTranslations } from '@/hooks/useTranslations';

interface Props {
  redditAuthor?: string;
  redditLabel?: string;
  redditUrl?: string;
}

export function DaySource({ redditAuthor, redditLabel, redditUrl }: Props) {
  const t = useTranslations('dayPage');

  if (!redditAuthor && !redditUrl) {
    return null;
  }

  return (
    <Box bg="bg.subtle" borderRadius="card" data-testid="DaySource" mb={6} p={8}>
      <HStack gap={2} mb={2}>
        <MessageSquare size={15} />
        <Text fontSize="sm" fontWeight="semibold">
          {t('dataSource')}
        </Text>
      </HStack>
      <Stack gap={1.5}>
        {redditAuthor ? (
          <Text color="fg.muted" fontSize="sm">
            {t('infographicsBy')}{' '}
            <ExternalLink href={`https://old.reddit.com/user/${redditAuthor}`}>
              u/{redditAuthor}
            </ExternalLink>
          </Text>
        ) : null}
        {redditUrl ? (
          <HStack fontSize="sm" gap={2}>
            <ExternalLink href={redditUrl}>{redditLabel ?? t('redditPost')}</ExternalLink>
          </HStack>
        ) : null}
      </Stack>
    </Box>
  );
}
