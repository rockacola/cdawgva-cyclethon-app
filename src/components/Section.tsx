'use client';

import { Box, Heading, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { PageContainer } from '@/components/PageContainer';

interface SectionProps {
  children: ReactNode;
  // A small accent label above the content.
  label?: string;
  // Alternate plain and subtle bands down a page, or fill one with a pale blue or the navy.
  tone?: 'plain' | 'subtle' | 'tint' | 'band';
  // An optional heading under the label.
  title?: string;
}

// A full-width band that brings its own container, so pages do not wrap
// sections in PageContainer.
const BAND_BG = {
  band: 'band',
  plain: undefined,
  subtle: 'bg.subtle',
  tint: 'tint.card',
};

export function Section({ children, label, tone = 'plain', title }: SectionProps) {
  // Text colour on the navy band
  const onFill = tone === 'band' ? 'band.contrast' : undefined;
  return (
    <Box
      as="section"
      bg={BAND_BG[tone]}
      color={onFill}
      data-testid="Section"
      py={{ base: 12, md: 20 }}
    >
      <PageContainer>
        {label ? (
          <Text color={onFill} mb={title ? 2 : 5} textStyle={onFill ? 'labelPlain' : 'label'}>
            {label}
          </Text>
        ) : null}
        {title ? (
          <Heading as="h2" color={onFill} mb={5} textStyle="heading">
            {title}
          </Heading>
        ) : null}
        {children}
      </PageContainer>
    </Box>
  );
}
