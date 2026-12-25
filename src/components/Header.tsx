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
import { HeaderControls } from '@/components/HeaderControls';
import { HeaderNavLink as NavLink } from '@/components/HeaderNavLink';
import { useTranslations } from '@/hooks/useTranslations';
import { getEdition } from '@/lib/editions';
import { useEditionContext } from '@/providers/EditionProvider';

export function Header() {
  const year = useEditionContext();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const t = useTranslations('header');

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setDrawerOpen(false);
  }

  const homeHref = `/${year}`;
  const journeyHref = `/${year}/journey`;
  // Site-level pages sit at the root, outside any year. See ADR 0001 addendum.
  const aboutCyclethonHref = '/about-cyclethon';
  const aboutSiteHref = '/about';
  const editionsHref = '/';
  const donationsLiveHref = `/${year}/donations/live`;
  const donationsSearchHref = `/${year}/donations/search`;
  const donationsTopHref = `/${year}/donations/top`;

  const siteNavLinks = [
    { href: aboutCyclethonHref, labelKey: 'aboutCyclethon' },
    { href: aboutSiteHref, labelKey: 'aboutSite' },
    { href: editionsHref, labelKey: 'editions' },
  ];

  const standaloneNavLinks = [{ href: journeyHref, labelKey: 'journey' }, ...siteNavLinks];

  const donationNavLinks = [
    { href: donationsLiveHref, labelKey: 'live' },
    { href: donationsSearchHref, labelKey: 'search' },
    { href: donationsTopHref, labelKey: 'top' },
  ];

  const isDonationsActive = pathname.includes('/donations/');
  const edition = getEdition(year);
  const isArchivedEdition = edition !== undefined && !edition.isLive;
  // legacy-stats years don't have a donations or journey route tree, so they
  // get the year's home plus the site-level pages, not links into pages that
  // don't exist.
  const isLegacyStructure = edition?.structure === 'legacy-stats';

  const allNavLinks = isLegacyStructure
    ? [{ href: homeHref, labelKey: 'home' }, ...siteNavLinks]
    : [
        { href: homeHref, labelKey: 'home' },
        { href: donationsLiveHref, labelKey: 'liveDonations' },
        { href: donationsSearchHref, labelKey: 'searchDonations' },
        { href: donationsTopHref, labelKey: 'topDonors' },
        { href: journeyHref, labelKey: 'journey' },
        ...siteNavLinks,
      ];

  return (
    <Box as="header" borderBottomWidth="1px" px={{ base: 4, md: 8 }} py={3}>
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
          <NavLink active={pathname === homeHref} href={homeHref}>
            {t('home')}
          </NavLink>

          {isLegacyStructure ? (
            siteNavLinks.map(({ href, labelKey }) => (
              <NavLink active={isActiveHref(pathname, href)} href={href} key={href}>
                {t(labelKey)}
              </NavLink>
            ))
          ) : (
            <>
              {/* Donations group */}
              <NavLink active={isDonationsActive} href={donationsLiveHref}>
                {t('donations')}
              </NavLink>
              {isDonationsActive
                ? donationNavLinks.map(({ href, labelKey }) => (
                    <NavLink active={pathname.startsWith(href)} href={href} key={href} sub>
                      {t(labelKey)}
                    </NavLink>
                  ))
                : null}

              {standaloneNavLinks.map(({ href, labelKey }) => (
                <NavLink active={isActiveHref(pathname, href)} href={href} key={href}>
                  {t(labelKey)}
                </NavLink>
              ))}
            </>
          )}
        </HStack>

        <Spacer display={{ base: 'flex', md: 'none' }} />

        {/* Right controls */}
        <HeaderControls>
          {isArchivedEdition ? null : (
            <DonateLinkButton display={{ base: 'none', md: 'inline-block' }} />
          )}
        </HeaderControls>

        {/* Mobile drawer */}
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
                    {allNavLinks.map(({ href, labelKey }) => {
                      const isActive = isActiveHref(pathname, href, href === homeHref);
                      return (
                        <Link
                          _hover={{ bg: 'bg.subtle', textDecoration: 'none' }}
                          asChild
                          bgColor={isActive ? 'bg.subtle' : undefined}
                          borderRadius="sm"
                          display="block"
                          fontWeight={isActive ? 'semibold' : 'normal'}
                          key={href}
                          px={3}
                          py={2}
                        >
                          <NextLink href={href}>{t(labelKey)}</NextLink>
                        </Link>
                      );
                    })}
                    {isArchivedEdition ? null : <DonateLinkButton display="block" mt={2} />}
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

// The root path only matches exactly, so "/" is not active on every page, and
// a year's home matches exactly too, so it is not active on its sub-pages.
function isActiveHref(pathname: string, href: string, exact = false): boolean {
  return exact || href === '/' ? pathname === href : pathname.startsWith(href);
}
