'use client';

import { Box, Heading, SimpleGrid } from '@chakra-ui/react';

import { VideoCard } from '@/components/VideoCard';
import { useTranslations } from '@/hooks/useTranslations';
import type { LegacyEditionContent } from '@/lib/editionContent';
import type { Vod } from '@/lib/editionVods';
import { getYouTubeVideoId } from '@/lib/youtube';

function SubHeading({ children }: { children: React.ReactNode }) {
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
  vods: Vod[];
}

// The video side of a finished edition: the recap videos (ConnorDawg's, and
// Abroad in Japan's when there is one) as large thumbnails, then Connor's full
// stream VODs as a grid of small ones. Cards are capped in width, so a single
// recap sits at half the column and does not stretch across it.
export function EditionVideos({ content, vods }: Props) {
  const t = useTranslations('legacyEdition');
  const td = useTranslations('dayNav');

  const recaps = [
    { caption: t('recapVideoLink'), url: content.recapVideoUrl },
    { caption: t('abroadInJapanVideoLink'), url: content.abroadInJapanVideoUrl },
  ].flatMap(({ caption, url }) => {
    const id = url ? getYouTubeVideoId(url) : null;
    return id ? [{ caption, id }] : [];
  });

  if (recaps.length === 0 && vods.length === 0) {
    return null;
  }

  return (
    <Box data-testid="EditionVideos">
      {recaps.length > 0 ? (
        <Box>
          <SubHeading>{t('recapsHeading')}</SubHeading>
          <SimpleGrid columns={{ base: 1, sm: 2 }} gap={5}>
            {recaps.map(({ caption, id }) => (
              <VideoCard caption={caption} key={id} videoId={id} />
            ))}
          </SimpleGrid>
        </Box>
      ) : null}

      {vods.length > 0 ? (
        <Box mt={recaps.length > 0 ? { base: 10, md: 12 } : 0}>
          <SubHeading>{t('vodsHeading')}</SubHeading>
          <SimpleGrid columns={{ base: 2, sm: 3 }} gap={4}>
            {vods.map((vod) => (
              <VideoCard
                badge={vod.duration}
                caption={vod.day === null ? t('bonusLabel') : td('dayLabel', { day: vod.day })}
                key={vod.id}
                size="small"
                title={vod.title}
                videoId={vod.id}
              />
            ))}
          </SimpleGrid>
        </Box>
      ) : null}
    </Box>
  );
}
