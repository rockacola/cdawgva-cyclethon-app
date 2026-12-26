'use client';

import { HStack } from '@chakra-ui/react';
import { usePathname } from 'next/navigation';

import { HeaderNavLink as NavLink } from '@/components/HeaderNavLink';
import { PageContainer } from '@/components/PageContainer';
import { useTranslations } from '@/hooks/useTranslations';
import { useEditionContext } from '@/providers/EditionProvider';

// Second-tier nav for an edition that has its own sections: a segmented pill
// group, centred on desktop. Overview is the first item. Scrolls sideways (left
// aligned) on narrow screens instead of wrapping. Only 2026 uses it today.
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
    <nav aria-label={String(year)} data-testid="EditionSubNav">
      <PageContainer>
        <HStack
          bg="tint.peach"
          borderRadius="pill"
          css={{ scrollbarWidth: 'none' }}
          gap={0.5}
          maxW="100%"
          mx={{ base: 0, md: 'auto' }}
          overflowX="auto"
          p={1}
          w="fit-content"
          whiteSpace="nowrap"
        >
          {items.map(({ exact, href, label }) => (
            <NavLink
              active={exact ? pathname === href : pathname.startsWith(href)}
              href={href}
              key={href}
              segmented
            >
              {label}
            </NavLink>
          ))}
        </HStack>
      </PageContainer>
    </nav>
  );
}
