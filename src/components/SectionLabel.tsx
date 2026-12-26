import { Text } from '@chakra-ui/react';

interface Props {
  children: React.ReactNode;
  // Overrides the accent colour, for a label on a filled band.
  color?: string;
}

export function SectionLabel({ children, color }: Props) {
  return (
    <Text
      color={color}
      data-testid="SectionLabel"
      mb={5}
      textStyle={color ? 'labelPlain' : 'label'}
    >
      {children}
    </Text>
  );
}
