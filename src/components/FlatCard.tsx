import { Box, Flex, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { ExternalLink } from '@/components/ExternalLink';

export interface FlatCardProps {
  body: string;
  href?: string;
  icon: ReactNode;
  label?: string;
  // Pale blue for facts (info), pale peach for things to do (action). Neutral when left out.
  tint?: 'action' | 'info';
  title: string;
}

const LAYER_STYLES = { action: 'cardAction', info: 'cardTint' } as const;

export function FlatCard({ body, href, icon, label, tint, title }: FlatCardProps) {
  return (
    <Box data-testid="FlatCard" layerStyle={tint ? LAYER_STYLES[tint] : 'card'}>
      <Flex align="center" color="accent.fg" gap={2} mb={3}>
        {icon}
        <Text textStyle="labelPlain">{title}</Text>
      </Flex>
      <Text color="fg.muted" fontSize="sm" lineHeight={1.6}>
        {body}
      </Text>
      {href && label ? (
        <ExternalLink
          _hover={{ color: 'fg' }}
          color={tint ? 'fg.muted' : 'fg.subtle'}
          href={href}
          mt={3}
          textStyle={tint ? 'captionPlain' : 'caption'}
        >
          {label}
        </ExternalLink>
      ) : null}
    </Box>
  );
}
