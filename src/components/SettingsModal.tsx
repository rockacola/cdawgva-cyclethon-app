'use client';

import { Box, Dialog, Flex, HStack, IconButton, Portal, Text } from '@chakra-ui/react';
import { X } from 'lucide-react';

import { useTranslations } from '@/hooks/useTranslations';
import {
  APPEARANCE_MODES,
  APPEARANCE_TRANSLATION_KEYS,
  LOCALE_LABELS,
  LOCALE_MODES,
  TIMEZONE_MODES,
  TIMEZONE_TRANSLATION_KEYS,
} from '@/lib/constants';
import { useAppearanceContext } from '@/providers/AppearanceProvider';
import { useLocaleContext } from '@/providers/LocaleProvider';
import { useTimezoneContext } from '@/providers/TimezoneProvider';

interface Props {
  onClose: () => void;
  open: boolean;
}

interface SettingRowProps {
  label: string;
  last?: boolean;
  options: {
    active: boolean;
    label: string;
    onSelect: () => void;
  }[];
}

function SettingRow({ label, last, options }: SettingRowProps) {
  return (
    <Flex
      align="center"
      borderBottomWidth={last ? '0' : '1px'}
      borderColor="border"
      flexWrap="wrap"
      gap={3}
      justify="space-between"
      py={4}
    >
      <Text color="fg.subtle" textStyle="labelPlain">
        {label}
      </Text>
      <HStack gap={2}>
        {options.map((opt) => (
          <Box
            _hover={opt.active ? undefined : { bg: 'tint.peachStrong', color: 'fg' }}
            as="button"
            cursor={opt.active ? 'default' : 'pointer'}
            key={opt.label}
            layerStyle={opt.active ? 'chipActive' : 'chip'}
            onClick={opt.onSelect}
            textStyle="ui"
          >
            {opt.label}
          </Box>
        ))}
      </HStack>
    </Flex>
  );
}

export function SettingsModal({ onClose, open }: Props) {
  const { appearanceMode, setAppearanceMode } = useAppearanceContext();
  const { localeMode, setLocaleMode } = useLocaleContext();
  const { setTimezoneMode, timezoneMode } = useTimezoneContext();
  const t = useTranslations('settings');

  return (
    <Dialog.Root
      onOpenChange={(e) => !e.open && onClose()}
      open={open}
      size={{ base: 'full', md: 'sm' }}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content
            bg="bg.panel"
            borderRadius="card"
            boxShadow="floating"
            data-testid="SettingsModal"
          >
            <Dialog.Header>
              <Dialog.Title textStyle="heading">{t('title')}</Dialog.Title>
              <Dialog.CloseTrigger asChild>
                <IconButton aria-label="Close settings" size="sm" variant="ghost">
                  <X size={16} />
                </IconButton>
              </Dialog.CloseTrigger>
            </Dialog.Header>

            <Dialog.Body pb={2} pt={0}>
              <SettingRow
                label={t('appearance')}
                options={APPEARANCE_MODES.map((mode) => ({
                  active: mode === appearanceMode,
                  label: t(APPEARANCE_TRANSLATION_KEYS[mode]),
                  onSelect: () => setAppearanceMode(mode),
                }))}
              />
              <SettingRow
                label={t('timezone')}
                options={TIMEZONE_MODES.map((mode) => ({
                  active: mode === timezoneMode,
                  label: t(TIMEZONE_TRANSLATION_KEYS[mode]),
                  onSelect: () => setTimezoneMode(mode),
                }))}
              />
              <SettingRow
                label={t('language')}
                last
                options={LOCALE_MODES.map((mode) => ({
                  active: mode === localeMode,
                  label: mode === 'System' ? t('languageSystem') : LOCALE_LABELS[mode],
                  onSelect: () => setLocaleMode(mode),
                }))}
              />
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
