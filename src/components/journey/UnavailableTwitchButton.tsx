'use client';

import { Box, Button, Portal, Tooltip } from '@chakra-ui/react';
import { useEffect, useRef, useState } from 'react';
import { SiTwitch } from 'react-icons/si';

import { useTranslations } from '@/hooks/useTranslations';

const TWITCH_COLOR = '#9146FF';
// How long a tapped tooltip stays open. Touch has no hover, and the tooltip
// library ignores touch, so a tap opens it by hand.
const TAP_OPEN_MS = 3000;

// The "Watch on Twitch" button for a day whose Twitch VOD has expired. Twitch
// deletes past broadcasts after a while, so the button is disabled and a
// tooltip says why: on hover and keyboard focus (the library) and on tap
// (handled here). The wrapper takes the pointer events, and so sets the
// not-allowed cursor, because a disabled button swallows them.
export function UnavailableTwitchButton() {
  const t = useTranslations('dayPage');
  const [open, setOpen] = useState(false);
  const holdUntil = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(function clearTimerOnUnmount() {
    return () => clearTimeout(closeTimer.current);
  }, []);

  return (
    <Tooltip.Root
      closeOnClick={false}
      closeOnPointerDown={false}
      onOpenChange={(details) => {
        // A tap is followed by the library's own "pointer left", ignore that
        // until the tap's time is up.
        if (!details.open && Date.now() < holdUntil.current) {
          return;
        }
        setOpen(details.open);
      }}
      open={open}
      positioning={{ placement: 'top' }}
    >
      <Tooltip.Trigger asChild>
        <Box
          cursor="not-allowed"
          data-testid="UnavailableTwitchButton"
          display="block"
          onClick={() => {
            holdUntil.current = Date.now() + TAP_OPEN_MS;
            setOpen(true);
            clearTimeout(closeTimer.current);
            closeTimer.current = setTimeout(() => setOpen(false), TAP_OPEN_MS);
          }}
          role="group"
          tabIndex={0}
          w="full"
        >
          <Button
            aria-disabled
            disabled
            pointerEvents="none"
            size="sm"
            style={{ borderColor: TWITCH_COLOR, color: TWITCH_COLOR }}
            variant="ghost"
            width="full"
          >
            <SiTwitch size={15} />
            {t('watchOnTwitch')}
          </Button>
        </Box>
      </Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content
            color="fg"
            layerStyle="panel"
            maxW="64"
            px={3}
            py={2}
            textStyle="captionPlain"
          >
            {t('twitchVodUnavailable')}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  );
}
