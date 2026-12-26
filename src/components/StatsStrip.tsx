'use client';

import { Box, Grid, Text } from '@chakra-ui/react';

import { useCountUpTexts } from '@/hooks/useCountUpTexts';

export interface StatItem {
  label: string;
  value: string;
}

interface Props {
  items: StatItem[];
}

// The row of headline numbers under the hero (days, distance, donors,
// donations), one card each, counting up from zero when it first shows. Shows
// whatever items it is given, so an edition without a known distance simply has
// one card fewer.
export function StatsStrip({ items }: Props) {
  const values = useCountUpTexts(items.map((item) => item.value));
  return (
    <Grid
      data-testid="StatsStrip"
      gap={4}
      gridTemplateColumns={{
        base: 'repeat(2, minmax(0, 1fr))',
        md: `repeat(${Math.min(Math.max(items.length, 1), 4)}, 1fr)`,
      }}
      mt={{ base: 8, md: 10 }}
    >
      {items.map(({ label }, index) => (
        <Box
          gridColumn={
            // A lone last card spans both columns on a phone
            items.length % 2 === 1 && index === items.length - 1
              ? { base: 'span 2', md: 'auto' }
              : undefined
          }
          key={label}
          layerStyle="cardTint"
        >
          <Text
            fontSize={{ base: '18px', md: '32px' }}
            textStyle="headingTight"
            whiteSpace="nowrap"
          >
            <Text as="span" textStyle="numeric">
              {values[index]}
            </Text>
          </Text>
          <Text color="fg.muted" mt={1} textStyle="captionPlain">
            {label}
          </Text>
        </Box>
      ))}
    </Grid>
  );
}
