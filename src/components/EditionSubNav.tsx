'use client';

import { Box, HStack } from '@chakra-ui/react';
import { usePathname } from 'next/navigation';

import { HeaderNavLink as NavLink } from '@/components/HeaderNavLink';
import { useTranslations } from '@/hooks/useTranslations';
import { useEditionContext } from '@/providers/EditionProvider';

// Second-tier nav for an edition that has its own sections, centred like the
// first tier. Overview is the first item. Scrolls sideways (left aligned) on
// narrow screens instead of wrapping. Only 2026 uses it today.
export function EditionSubNav() {
  const year = useEditionContext();
  const pathname = usePathname();
  const t = useTranslations('header');
  const base = `/${year}`;

  const items = [
    { exact: true, href: base, label: t('overview') },
    { exact: false, href: `${base}/donations/search`, label: t('searchDonations') },
    { exact: false, href: `${base}/donations/top`, label: t('topDonors') },
    { exact: false, href: `${base}/journey`, label: t('journey') },
    { exact: false, href: `${base}/finish-line`, label: t('finishLine') },
  ];

  return (
    <Box
      aria-label={String(year)}
      as="nav"
      bg="bg.subtle"
      borderBottomWidth="1px"
      data-testid="EditionSubNav"
      px={{ base: 4, md: 8 }}
    >
      <HStack
        gap={0}
        justify={{ base: 'flex-start', md: 'center' }}
        maxW="7xl"
        mx="auto"
        overflowX="auto"
        py={2}
        whiteSpace="nowrap"
      >
        {items.map(({ exact, href, label }) => (
          <NavLink
            active={exact ? pathname === href : pathname.startsWith(href)}
            href={href}
            key={href}
          >
            {label}
          </NavLink>
        ))}
      </HStack>
    </Box>
  );
}
