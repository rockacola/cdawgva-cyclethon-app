import type { BoxProps } from '@chakra-ui/react';
import { Box } from '@chakra-ui/react';

import { PageContainer } from '@/components/PageContainer';

interface Props extends BoxProps {
  // Skip the container when the page already provides one.
  bare?: boolean;
  // A pale blue band behind the header.
  tone?: 'plain' | 'tint';
}

export function PageHeader({ bare = false, children, tone = 'plain', ...props }: Props) {
  return (
    <Box
      bg={tone === 'tint' ? 'tint.card' : undefined}
      data-testid="PageHeader"
      py={{ base: 10, md: 14 }}
      {...props}
    >
      {bare ? children : <PageContainer>{children}</PageContainer>}
    </Box>
  );
}
