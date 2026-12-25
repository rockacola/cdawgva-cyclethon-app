import { Box, Flex, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { ExternalLink } from '@/components/ExternalLink';

export interface FlatCardProps {
  body: string;
  href?: string;
  icon: ReactNode;
  label?: string;
  title: string;
}

export function FlatCard({ body, href, icon, label, title }: FlatCardProps) {
  return (
    <Box data-testid="FlatCard" layerStyle="card">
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
          color="fg.subtle"
          href={href}
          mt={3}
          textStyle="caption"
        >
          {label}
        </ExternalLink>
      ) : null}
    </Box>
  );
}
