'use client';

import { Box, Heading, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { PageContainer } from '@/components/PageContainer';

interface SectionProps {
  children: ReactNode;
  // A small accent label above the content.
  label?: string;
  // Alternate plain and subtle bands down a page.
  tone?: 'plain' | 'subtle';
  // An optional heading under the label.
  title?: string;
}

// A full-width band that brings its own container, so pages do not wrap
// sections in PageContainer.
export function Section({ children, label, tone = 'plain', title }: SectionProps) {
  return (
    <Box
      as="section"
      bg={tone === 'subtle' ? 'bg.subtle' : undefined}
      data-testid="Section"
      py={{ base: 12, md: 20 }}
    >
      <PageContainer>
        {label ? (
          <Text mb={title ? 2 : 5} textStyle="label">
            {label}
          </Text>
        ) : null}
        {title ? (
          <Heading as="h2" mb={5} textStyle="heading">
            {title}
          </Heading>
        ) : null}
        {children}
      </PageContainer>
    </Box>
  );
}
