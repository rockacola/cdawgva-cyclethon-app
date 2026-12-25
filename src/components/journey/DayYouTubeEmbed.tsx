'use client';

import { Box, Button, Stack } from '@chakra-ui/react';
import Image from 'next/image';
import { SiTwitch, SiYoutube } from 'react-icons/si';

import { ExternalLink } from '@/components/ExternalLink';
import { useTranslations } from '@/hooks/useTranslations';
import { TWITCH_VODS_AVAILABLE } from '@/lib/constants';
import { getYouTubeVideoId } from '@/lib/youtube';

import { UnavailableTwitchButton } from './UnavailableTwitchButton';

const TWITCH_COLOR = '#9146FF';
const YOUTUBE_COLOR = '#FF0000';

interface Props {
  twitchUrl?: string;
  youtubeUrl?: string;
}

export function DayYouTubeEmbed({ twitchUrl, youtubeUrl }: Props) {
  const t = useTranslations('dayPage');
  const id = youtubeUrl ? getYouTubeVideoId(youtubeUrl) : null;
  const thumbnailUrl = id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;

  return (
    <Stack data-testid="DayYouTubeEmbed" gap={2}>
      {thumbnailUrl ? (
        <Box
          borderRadius="embed"
          overflow="hidden"
          position="relative"
          style={{ aspectRatio: '16/9' }}
        >
          <Image
            alt="YouTube thumbnail"
            fill
            sizes="(max-width: 1024px) 100vw, 280px"
            src={thumbnailUrl}
            style={{ objectFit: 'cover' }}
          />
        </Box>
      ) : null}

      {youtubeUrl ? (
        <Button
          asChild
          size="sm"
          style={{ borderColor: YOUTUBE_COLOR, color: YOUTUBE_COLOR }}
          variant="ghost"
          width="full"
        >
          <ExternalLink _hover={{ textDecoration: 'none' }} href={youtubeUrl}>
            <SiYoutube size={15} />
            {t('watchOnYouTube')}
          </ExternalLink>
        </Button>
      ) : null}

      {twitchUrl ? (
        TWITCH_VODS_AVAILABLE ? (
          <Button
            asChild
            size="sm"
            style={{ borderColor: TWITCH_COLOR, color: TWITCH_COLOR }}
            variant="ghost"
            width="full"
          >
            <ExternalLink _hover={{ textDecoration: 'none' }} href={twitchUrl}>
              <SiTwitch size={15} />
              {t('watchOnTwitch')}
            </ExternalLink>
          </Button>
        ) : (
          <UnavailableTwitchButton />
        )
      ) : null}
    </Stack>
  );
}
