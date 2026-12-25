import { Box } from '@chakra-ui/react';
import Image from 'next/image';

interface Props {
  alt: string;
  src: string;
}

export function AvatarImage({ alt, src }: Props) {
  return (
    <Box
      aspectRatio={4 / 3}
      borderRadius="media"
      data-testid="AvatarImage"
      overflow="hidden"
      position="relative"
      w="full"
    >
      <Image alt={alt} fill src={src} style={{ objectFit: 'cover' }} />
    </Box>
  );
}
