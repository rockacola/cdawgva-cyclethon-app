import type { BoxProps } from '@chakra-ui/react';
import { Box } from '@chakra-ui/react';

import { PageContainer } from '@/components/PageContainer';

interface Props extends BoxProps {
  // Skip the container when the page already provides one.
  bare?: boolean;
}

export function PageHeader({ bare = false, children, ...props }: Props) {
  return (
    <Box data-testid="PageHeader" py={{ base: 10, md: 14 }} {...props}>
      {bare ? children : <PageContainer>{children}</PageContainer>}
    </Box>
  );
}
