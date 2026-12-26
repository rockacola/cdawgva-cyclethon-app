'use client';

import { Box, Text } from '@chakra-ui/react';
import { Play } from 'lucide-react';

import { ExternalLink } from '@/components/ExternalLink';
import { YouTubeThumbnail } from '@/components/YouTubeThumbnail';

interface Props {
  // Shown on the thumbnail's corner, for example a video length.
  badge?: string;
  // A short line above the title, for example "Day 3" or "Recap by ConnorDawg".
  caption: string;
  size?: 'large' | 'small';
  title?: string;
  videoId: string;
}

// A YouTube thumbnail that opens the video on YouTube in a new tab. The whole
// card is the link, so it has a play badge in place of the external-link icon.
export function VideoCard({ badge, caption, size = 'large', title, videoId }: Props) {
  const large = size === 'large';
  return (
    <ExternalLink
      _hover={{
        textDecoration: 'none',
        '& .thumb': {
          filter: 'brightness(1.08)',
          '@media (prefers-reduced-motion: no-preference)': {
            boxShadow: 'lift',
            transform: 'translateY(-2px)',
          },
        },
      }}
      color="fg"
      data-testid="VideoCard"
      display="block"
      href={`https://www.youtube.com/watch?v=${videoId}`}
      showIcon={false}
    >
      <Box
        borderRadius="media"
        className="thumb"
        position="relative"
        transition="filter .2s ease-out, transform .2s ease-out, box-shadow .2s ease-out"
      >
        <YouTubeThumbnail
          alt=""
          quality={large ? 'high' : 'standard'}
          sizes={large ? '(max-width: 640px) 100vw, 480px' : '(max-width: 640px) 50vw, 240px'}
          videoId={videoId}
        />
        <Box
          alignItems="center"
          bg="blackAlpha.700"
          borderRadius="full"
          color="white"
          display="flex"
          h={large ? 12 : 8}
          justifyContent="center"
          left="50%"
          position="absolute"
          top="50%"
          transform="translate(-50%, -50%)"
          w={large ? 12 : 8}
        >
          <Play fill="currentColor" size={large ? 20 : 14} />
        </Box>
        {badge ? (
          <Text
            bg="blackAlpha.800"
            borderRadius="pill"
            bottom={1.5}
            color="white"
            lineHeight={1}
            position="absolute"
            px={2}
            py={1}
            right={1.5}
            textStyle="captionPlain"
          >
            {badge}
          </Text>
        ) : null}
      </Box>
      <Text mt={2} textStyle="caption">
        {caption}
      </Text>
      {title ? (
        <Text color="fg" lineClamp={2} mt={0.5} textStyle="ui">
          {title}
        </Text>
      ) : null}
    </ExternalLink>
  );
}
