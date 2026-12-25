import { Box, Grid, Text } from '@chakra-ui/react';

export interface StatItem {
  label: string;
  value: string;
}

interface Props {
  items: StatItem[];
}

// The row of headline numbers under the hero (days, distance, donors,
// donations), one card each. Shows whatever items it is given, so an edition
// without a known distance simply has one card fewer.
export function StatsStrip({ items }: Props) {
  return (
    <Grid
      data-testid="StatsStrip"
      gap={4}
      gridTemplateColumns={{
        base: 'repeat(2, 1fr)',
        md: `repeat(${Math.min(Math.max(items.length, 1), 4)}, 1fr)`,
      }}
      mt={{ base: 8, md: 10 }}
    >
      {items.map(({ label, value }) => (
        <Box key={label} layerStyle="card">
          <Text fontSize={{ base: '22px', md: '32px' }} textStyle="title">
            <Text as="span" textStyle="numeric">
              {value}
            </Text>
          </Text>
          <Text mt={1} textStyle="caption">
            {label}
          </Text>
        </Box>
      ))}
    </Grid>
  );
}
