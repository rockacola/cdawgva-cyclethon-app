'use client';

import { Link, Span } from '@chakra-ui/react';
import NextLink from 'next/link';

interface Props {
  active: boolean;
  children: React.ReactNode;
  href: string;
  // Inside a segmented group (EditionSubNav): the active item is a raised white pill.
  segmented?: boolean;
}

export function HeaderNavLink({ active, children, href, segmented = false }: Props) {
  return (
    <Link
      _hover={{ color: 'fg', textDecoration: 'none' }}
      asChild
      bg={active ? (segmented ? 'bg' : 'tint.peach') : 'transparent'}
      borderRadius="pill"
      boxShadow={active && segmented ? 'floating' : undefined}
      color={active ? 'fg' : 'fg.muted'}
      data-testid="HeaderNavLink"
      px="14px"
      py="6px"
      textStyle="ui"
      transition="background-color .2s ease-out, color .2s ease-out, box-shadow .2s ease-out"
    >
      <NextLink href={href}>
        <Span>{children}</Span>
      </NextLink>
    </Link>
  );
}
