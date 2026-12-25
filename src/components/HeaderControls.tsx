'use client';

import { Box, HStack, IconButton } from '@chakra-ui/react';
import { Settings } from 'lucide-react';
import { useState } from 'react';

import { SettingsModal } from '@/components/SettingsModal';
import { useLocaleContext } from '@/providers/LocaleProvider';

// The language toggle and settings button shared by the edition header and
// the site-level header, plus any extra controls (such as the donate button)
// passed as children.
export function HeaderControls({ children }: { children?: React.ReactNode }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { resolvedLocale, setLocaleMode } = useLocaleContext();

  return (
    <HStack data-testid="HeaderControls" gap={2}>
      <Box
        _hover={{ color: 'fg' }}
        as="button"
        borderRadius="sm"
        color="fg.subtle"
        cursor="pointer"
        fontFamily="mono"
        fontSize="sm"
        fontWeight="semibold"
        letterSpacing="widest"
        onClick={() => setLocaleMode(resolvedLocale === 'EN' ? 'JA' : 'EN')}
        px={1.5}
        py={1}
        textTransform="uppercase"
      >
        {resolvedLocale === 'EN' ? '日本語' : 'EN'}
      </Box>

      <IconButton
        aria-label="Open settings"
        onClick={() => setSettingsOpen(true)}
        size="sm"
        variant="ghost"
      >
        <Settings size={16} />
      </IconButton>

      {children}

      <SettingsModal onClose={() => setSettingsOpen(false)} open={settingsOpen} />
    </HStack>
  );
}
