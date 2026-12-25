'use client';

import { Box } from '@chakra-ui/react';
import Image from 'next/image';
import { useState } from 'react';

// Sizes YouTube serves, best first. Not every video has the biggest one (2024's
// recap does not), so an image that fails to load drops to the next size. The
// 4:3 sizes have black bars for a 16:9 video, which the cover crop below hides.
const QUALITY_CHAINS = {
  // 1280x720 with no bars, then 640x480, then 480x360.
  high: ['maxresdefault', 'sddefault', 'hqdefault'],
  // 480x360, always present. Enough for a small card.
  standard: ['hqdefault'],
} as const;

interface Props {
  alt: string;
  quality?: keyof typeof QUALITY_CHAINS;
  sizes: string;
  videoId: string;
}

export function YouTubeThumbnail({ alt, quality = 'standard', sizes, videoId }: Props) {
  const chain = QUALITY_CHAINS[quality];
  const [level, setLevel] = useState(0);

  return (
    <Box
      aspectRatio={16 / 9}
      bg="bg.muted"
      borderRadius="media"
      data-testid="YouTubeThumbnail"
      overflow="hidden"
      position="relative"
    >
      <Image
        alt={alt}
        fill
        onError={() => setLevel((current) => Math.min(current + 1, chain.length - 1))}
        sizes={sizes}
        src={`https://img.youtube.com/vi/${videoId}/${chain[level]}.jpg`}
        style={{ objectFit: 'cover' }}
      />
    </Box>
  );
}
