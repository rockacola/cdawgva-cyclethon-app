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

import { DonateLinkButton } from '@/components/DonateLinkButton';
import { EditionsMenu } from '@/components/EditionsMenu';
import { HeaderControls } from '@/components/HeaderControls';
import { HeaderNavLink as NavLink } from '@/components/HeaderNavLink';
import { useTranslations } from '@/hooks/useTranslations';
import { CURRENT_EDITION, EDITIONS } from '@/lib/editions';

// The one header, on every page: Home, About Cyclethon, About Site, and an
// Editions menu. It knows nothing about a particular year. An edition that has
// its own sections adds a second-tier nav below it (see EditionSubNav). See
// docs/adr/0001-year-scoped-editions.md.
export function Header() {
  const pathname = usePathname();
  const t = useTranslations('header');
  const tl = useTranslations('editions');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setDrawerOpen(false);
  }

  // Home is the current edition's page. There is no separate landing page.
  const homeHref = `/${CURRENT_EDITION.year}`;
  const pageLinks = [
    { href: homeHref, labelKey: 'home' },
    { href: '/about-cyclethon', labelKey: 'aboutCyclethon' },
    { href: '/about-site', labelKey: 'aboutSite' },
  ];
  // Home only matches its own page, not the edition's sub-pages.
  const isActive = (href: string): boolean =>
    href === homeHref ? pathname === href : pathname.startsWith(href);
  // The donate button only makes sense while a campaign is running.
  const hasLiveEdition = EDITIONS.some((edition) => edition.isLive);

  return (
    <Box as="header" borderBottomWidth="1px" data-testid="Header" px={{ base: 4, md: 8 }} py={3}>
      <HStack maxW="7xl" mx="auto">
        {/* Mobile burger */}
        <IconButton
          aria-label="Open menu"
          display={{ base: 'flex', md: 'none' }}
          onClick={() => setDrawerOpen(true)}
          size="sm"
          variant="ghost"
        >
          <Menu size={18} />
        </IconButton>

        {/* Wordmark */}
        <HStack asChild gap={2.5} textDecoration="none">
          <NextLink href={homeHref}>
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

        {/* Desktop nav */}
        <HStack display={{ base: 'none', md: 'flex' }} flex={1} gap={0} justify="center">
          {pageLinks.map(({ href, labelKey }) => (
            <NavLink active={isActive(href)} href={href} key={href}>
              {t(labelKey)}
            </NavLink>
          ))}
          <EditionsMenu />
        </HStack>

        <Spacer display={{ base: 'flex', md: 'none' }} />

        {/* Right controls */}
        <HeaderControls>
          {hasLiveEdition ? (
            <DonateLinkButton display={{ base: 'none', md: 'inline-block' }} />
          ) : null}
        </HeaderControls>

        {/* Mobile drawer: the Editions menu is a plain list here, no dropdown. */}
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
                    {pageLinks.map(({ href, labelKey }) => (
                      <DrawerLink active={isActive(href)} href={href} key={href}>
                        {t(labelKey)}
                      </DrawerLink>
                    ))}
                    <Span
                      color="fg.subtle"
                      fontFamily="mono"
                      fontSize="xs"
                      letterSpacing="widest"
                      pb={1}
                      pt={4}
                      px={3}
                      textTransform="uppercase"
                    >
                      {t('editions')}
                    </Span>
                    {[...EDITIONS].reverse().map((edition) => {
                      const href = `/${edition.year}`;
                      return (
                        <DrawerLink active={isActive(href)} href={href} key={href}>
                          {edition.year}
                          <Span color="fg.subtle" fontSize="xs" ml={2}>
                            {tl('title', { editionNumber: edition.editionNumber })}
                          </Span>
                        </DrawerLink>
                      );
                    })}
                    {hasLiveEdition ? <DonateLinkButton display="block" mt={2} /> : null}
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

function DrawerLink({
  active,
  children,
  href,
}: {
  active: boolean;
  children: React.ReactNode;
  href: string;
}) {
  return (
    <Link
      _hover={{ bg: 'bg.subtle', textDecoration: 'none' }}
      asChild
      bgColor={active ? 'bg.subtle' : undefined}
      borderRadius="sm"
      display="block"
      fontWeight={active ? 'semibold' : 'normal'}
      px={3}
      py={2}
    >
      <NextLink href={href}>{children}</NextLink>
    </Link>
  );
}
