'use client';

import { Link, Span } from '@chakra-ui/react';
import NextLink from 'next/link';

interface Props {
  active: boolean;
  children: React.ReactNode;
  href: string;
  sub?: boolean;
}

export function HeaderNavLink({ active, children, href, sub = false }: Props) {
  return (
    <Link
      _hover={{ color: 'fg', textDecoration: 'none', borderBottomColor: 'accent' }}
      asChild
      borderBottomColor={active ? 'accent' : 'transparent'}
      borderBottomWidth="1.5px"
      color={active ? 'fg' : 'fg.muted'}
      data-testid="HeaderNavLink"
      fontSize={sub ? '11px' : 'sm'}
      fontWeight={active ? 600 : 400}
      letterSpacing={sub ? 'wide' : 'normal'}
      pb={0.5}
      px={sub ? 2 : 3}
      py={1}
      textTransform={sub ? 'uppercase' : 'none'}
      transition="all 0.12s"
    >
      <NextLink href={href}>
        <Span>{children}</Span>
      </NextLink>
    </Link>
  );
}
