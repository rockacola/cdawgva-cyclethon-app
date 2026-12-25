'use client';

import { Button, HStack, IconButton } from '@chakra-ui/react';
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
      <Button
        onClick={() => setLocaleMode(resolvedLocale === 'EN' ? 'JA' : 'EN')}
        size="sm"
        variant="subtle"
      >
        {resolvedLocale === 'EN' ? '日本語' : 'EN'}
      </Button>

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
