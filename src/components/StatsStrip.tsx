import { Box, Grid, Text } from '@chakra-ui/react';

export interface StatItem {
  label: string;
  value: string;
}

interface Props {
  items: StatItem[];
}

// The row of headline numbers under the hero (days, distance, donors,
// donations). Shows whatever items it is given, so an edition without a known
// distance simply has one cell fewer.
export function StatsStrip({ items }: Props) {
  return (
    <Grid
      borderTopWidth="1px"
      data-testid="StatsStrip"
      gridTemplateColumns={{
        base: 'repeat(2, 1fr)',
        sm: `repeat(${Math.max(items.length, 1)}, 1fr)`,
      }}
      mt={{ base: 8, md: 10 }}
      pt={{ base: 4, md: 6 }}
    >
      {items.map(({ label, value }, i) => (
        <Box
          borderLeftWidth={{ base: i % 2 !== 0 ? '1px' : 0, sm: i > 0 ? '1px' : 0 }}
          borderTopWidth={{ base: i >= 2 ? '1px' : 0, sm: 0 }}
          key={label}
          pl={{ base: i % 2 !== 0 ? 3 : 0, sm: i > 0 ? 6 : 0 }}
          pr={{ base: i % 2 === 0 ? 3 : 0, sm: 0 }}
          py={{ base: 3, sm: 1 }}
        >
          <Text
            fontFamily="heading"
            fontSize={{ base: 'xl', md: '2xl' }}
            fontWeight={400}
            letterSpacing="-0.02em"
            lineHeight={1}
          >
            {value}
          </Text>
          <Text
            color="fg.subtle"
            fontFamily="mono"
            fontSize="sm"
            letterSpacing="widest"
            mt={0.5}
            textTransform="uppercase"
          >
            {label}
          </Text>
        </Box>
      ))}
    </Grid>
  );
}
