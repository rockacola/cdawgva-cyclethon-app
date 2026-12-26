'use client';

import type { LinkProps } from '@chakra-ui/react';

import { ExternalLink } from '@/components/ExternalLink';
import { useTranslations } from '@/hooks/useTranslations';
import { MAIN_DONATION_URL } from '@/lib/constants';

type DonateLinkButtonProps = Omit<LinkProps, 'href'> & {
  href?: string;
  // For a button on an accent coloured band: page colour fill, accent text.
  inverse?: boolean;
};

export function DonateLinkButton({
  href = MAIN_DONATION_URL,
  inverse = false,
  ...props
}: DonateLinkButtonProps) {
  const t = useTranslations('aboutCyclethon');

  return (
    <ExternalLink
      _hover={{ opacity: 0.88, textDecoration: 'none' }}
      background={inverse ? 'accent.contrast' : undefined}
      borderRadius="pill"
      color={inverse ? 'accent.solid' : 'accent.contrast'}
      data-testid="DonateLinkButton"
      display="inline-block"
      href={href}
      layerStyle={inverse ? undefined : 'accentSolid'}
      px={5}
      py="10px"
      textStyle="ui"
      transition="opacity .2s ease-out"
      {...props}
    >
      {t('charityDonateLink')}
    </ExternalLink>
  );
}
