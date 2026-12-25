import { Text } from '@chakra-ui/react';

interface Props {
  children: React.ReactNode;
}

export function SectionLabel({ children }: Props) {
  return (
    <Text data-testid="SectionLabel" mb={5} textStyle="label">
      {children}
    </Text>
  );
}
