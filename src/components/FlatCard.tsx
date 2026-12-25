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
    <Box borderColor="border" borderWidth="1px" data-testid="FlatCard" p={5}>
      <Flex align="center" color="accent" gap={2} mb={3}>
        {icon}
        <Text fontFamily="mono" fontSize="xs" letterSpacing="widest" textTransform="uppercase">
          {title}
        </Text>
      </Flex>
      <Text color="fg.muted" fontSize="sm" lineHeight={1.6}>
        {body}
      </Text>
      {href && label ? (
        <ExternalLink
          _hover={{ color: 'fg' }}
          color="fg.subtle"
          fontFamily="mono"
          fontSize="xs"
          href={href}
          letterSpacing="wide"
          mt={3}
        >
          {label}
        </ExternalLink>
      ) : null}
    </Box>
  );
}
