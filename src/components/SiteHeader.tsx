'use client';

import {
  Box,
  Drawer,
  HStack,
  IconButton,
  Link,
  Portal,
  Spacer,
  Span,
  Stack,
} from '@chakra-ui/react';
import { Menu, X } from 'lucide-react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { HeaderControls } from '@/components/HeaderControls';
import { HeaderNavLink as NavLink } from '@/components/HeaderNavLink';
import { useTranslations } from '@/hooks/useTranslations';
import { EDITIONS } from '@/lib/editions';

// Header for the pages that belong to no single edition: the landing page and
// the two about pages. Edition pages use Header, which is scoped to a year.
// See docs/adr/0001-year-scoped-editions.md (site-level pages addendum).
export function SiteHeader() {
  const pathname = usePathname();
  const t = useTranslations('header');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setDrawerOpen(false);
  }

  const pageLinks = [
    { href: '/', labelKey: 'home' },
    { href: '/about-cyclethon', labelKey: 'aboutCyclethon' },
    { href: '/about', labelKey: 'aboutSite' },
  ];
  const editionLinks = EDITIONS.map((e) => ({ href: `/${e.year}`, label: String(e.year) }));
  const isActive = (href: string): boolean =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <Box as="header" borderBottomWidth="1px" px={{ base: 4, md: 8 }} py={3}>
      <HStack maxW="7xl" mx="auto">
        <IconButton
          aria-label="Open menu"
          display={{ base: 'flex', md: 'none' }}
          onClick={() => setDrawerOpen(true)}
          size="sm"
          variant="ghost"
        >
          <Menu size={18} />
        </IconButton>

        <HStack asChild gap={2.5} textDecoration="none">
          <NextLink href="/">
            <Box display={{ base: 'none', sm: 'block' }}>
              <Span
                color="fg"
                fontSize="sm"
                fontWeight="semibold"
                lineHeight={1.2}
                textTransform="uppercase"
              >
                Cyclethon
              </Span>{' '}
              <Span
                color="fg.subtle"
                fontFamily="mono"
                fontSize="sm"
                letterSpacing="widest"
                lineHeight={1.2}
                textTransform="uppercase"
              >
                Tracker
              </Span>
            </Box>
          </NextLink>
        </HStack>

        <HStack display={{ base: 'none', md: 'flex' }} flex={1} gap={0} justify="center">
          {pageLinks.map(({ href, labelKey }) => (
            <NavLink active={isActive(href)} href={href} key={href}>
              {t(labelKey)}
            </NavLink>
          ))}
          {editionLinks.map(({ href, label }) => (
            <NavLink active={isActive(href)} href={href} key={href} sub>
              {label}
            </NavLink>
          ))}
        </HStack>

        <Spacer display={{ base: 'flex', md: 'none' }} />

        <HeaderControls />

        <Drawer.Root
          onOpenChange={(e) => setDrawerOpen(e.open)}
          open={drawerOpen}
          placement="start"
        >
          <Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner>
              <Drawer.Content>
                <Drawer.CloseTrigger asChild>
                  <IconButton
                    aria-label="Close menu"
                    position="absolute"
                    right={3}
                    size="sm"
                    top={3}
                    variant="ghost"
                  >
                    <X size={18} />
                  </IconButton>
                </Drawer.CloseTrigger>
                <Drawer.Body pt={12}>
                  <Stack gap={1}>
                    {[
                      ...pageLinks.map((l) => ({ href: l.href, label: t(l.labelKey) })),
                      ...editionLinks,
                    ].map(({ href, label }) => (
                      <Link
                        _hover={{ bg: 'bg.subtle', textDecoration: 'none' }}
                        asChild
                        bgColor={isActive(href) ? 'bg.subtle' : undefined}
                        borderRadius="sm"
                        display="block"
                        fontWeight={isActive(href) ? 'semibold' : 'normal'}
                        key={href}
                        px={3}
                        py={2}
                      >
                        <NextLink href={href}>{label}</NextLink>
                      </Link>
                    ))}
                  </Stack>
                </Drawer.Body>
              </Drawer.Content>
            </Drawer.Positioner>
          </Portal>
        </Drawer.Root>
      </HStack>
    </Box>
  );
}
