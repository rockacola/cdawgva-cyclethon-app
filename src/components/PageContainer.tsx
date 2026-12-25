import { Container } from '@chakra-ui/react';

interface Props {
  children: React.ReactNode;
}

// The 1072px column every page is laid out in.
export function PageContainer({ children }: Props) {
  return (
    <Container data-testid="PageContainer" maxW="67rem" px={{ base: 4, md: 6 }}>
      {children}
    </Container>
  );
}
