'use client';

import { Box, Grid, Heading, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface LedgerSectionProps {
  borderBottom?: boolean;
  children: ReactNode;
  index: string;
  // Optional: a section can be just the label in the side column.
  title?: string;
}

export function LedgerSection({ borderBottom = true, children, index, title }: LedgerSectionProps) {
  return (
    <Box
      borderBottomWidth={borderBottom ? '1px' : 0}
      data-testid="LedgerSection"
      py={{ base: 10, md: 16 }}
    >
      <Grid columnGap={{ base: 0, md: 10 }} templateColumns={{ base: '1fr', md: '200px 1fr' }}>
        {/* Side label column */}
        <Box display={{ base: 'none', md: 'block' }} position="relative">
          <Box position="sticky" pt={1} top={6}>
            <Text color="accent.fg" mb={title ? 3 : 0} textStyle="labelPlain">
              § {index}
            </Text>
            {title ? (
              <Heading as="h2" fontSize="xl" fontWeight={400} lineHeight={1.2} textStyle="heading">
                {title}
              </Heading>
            ) : null}
          </Box>
        </Box>

        {/* Mobile label */}
        <Box display={{ base: 'block', md: 'none' }} mb={5}>
          <Text color="accent.fg" mb={title ? 1 : 0} textStyle="labelPlain">
            § {index}
          </Text>
          {title ? (
            <Heading as="h2" fontSize="xl" fontWeight={400} textStyle="heading">
              {title}
            </Heading>
          ) : null}
        </Box>

        {/* Content column */}
        <Box>{children}</Box>
      </Grid>
    </Box>
  );
}
