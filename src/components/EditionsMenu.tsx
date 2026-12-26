'use client';

import { Box, HStack, Link, Span, Text } from '@chakra-ui/react';
import { ChevronDown } from 'lucide-react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { useTranslations } from '@/hooks/useTranslations';
import { EDITIONS } from '@/lib/editions';

const CLOSE_DELAY_MS = 150;

// Desktop "Editions" dropdown. Opens on mouse hover and on click, with a caret
// showing it expands. A click while it is open from hover pins it open, so it
// does not flicker shut under the pointer; a second click, Escape, or a click
// elsewhere closes it. Touch has no hover, so a tap simply toggles. Mobile uses
// the drawer in Header instead, which lists the years without a dropdown.
export function EditionsMenu() {
  const t = useTranslations('header');
  const tl = useTranslations('editions');
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setPinned(false);
  }

  useEffect(
    function closeOnOutsideInteraction() {
      if (!open) {
        return;
      }
      const onPointerDown = (event: PointerEvent) => {
        if (!wrapperRef.current?.contains(event.target as Node)) {
          setOpen(false);
          setPinned(false);
        }
      };
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setOpen(false);
          setPinned(false);
          // The focused menu link unmounts with the menu, so hand focus back to the trigger.
          triggerRef.current?.focus();
        }
      };
      document.addEventListener('pointerdown', onPointerDown);
      document.addEventListener('keydown', onKeyDown);
      return () => {
        document.removeEventListener('pointerdown', onPointerDown);
        document.removeEventListener('keydown', onKeyDown);
      };
    },
    [open]
  );

  useEffect(function clearTimerOnUnmount() {
    return () => clearTimeout(closeTimer.current);
  }, []);

  const active = EDITIONS.some((edition) => pathname.startsWith(`/${edition.year}`));

  return (
    <Box
      data-testid="EditionsMenu"
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
          setPinned(false);
        }
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          clearTimeout(closeTimer.current);
          setOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse' && !pinned) {
          closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
        }
      }}
      position="relative"
      ref={wrapperRef}
    >
      <Box
        _hover={{ color: 'fg' }}
        aria-expanded={open}
        aria-haspopup="true"
        as="button"
        bg={active || open ? 'tint.peach' : 'transparent'}
        borderRadius="pill"
        color={active || open ? 'fg' : 'fg.muted'}
        cursor="pointer"
        onClick={() => {
          if (open && pinned) {
            setOpen(false);
            setPinned(false);
          } else {
            setOpen(true);
            setPinned(true);
          }
        }}
        px="14px"
        py="6px"
        ref={triggerRef}
        textStyle="ui"
        transition="background-color .2s ease-out, color .2s ease-out"
      >
        <HStack gap={1}>
          <Span>{t('editions')}</Span>
          <Box
            display="inline-flex"
            transform={open ? 'rotate(180deg)' : undefined}
            transition="transform 0.12s"
          >
            <ChevronDown size={14} />
          </Box>
        </HStack>
      </Box>

      {open ? (
        <Box
          layerStyle="panel"
          left={0}
          minW="52"
          position="absolute"
          py={1}
          top="100%"
          zIndex="dropdown"
        >
          {[...EDITIONS].reverse().map((edition) => {
            const href = `/${edition.year}`;
            const current = pathname.startsWith(href);
            return (
              <Link
                _hover={{ bg: 'tint.peach', textDecoration: 'none' }}
                asChild
                borderRadius="10px"
                display="block"
                fontWeight={current ? 600 : 400}
                key={edition.year}
                px={4}
                py={2}
              >
                <NextLink href={href}>
                  <HStack justify="space-between">
                    <Span>{edition.year}</Span>
                    <Text color="fg.subtle" fontSize="xs">
                      {tl('title', { editionNumber: edition.editionNumber })}
                    </Text>
                  </HStack>
                </NextLink>
              </Link>
            );
          })}
        </Box>
      ) : null}
    </Box>
  );
}
