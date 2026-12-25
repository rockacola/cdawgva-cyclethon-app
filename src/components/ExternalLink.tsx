'use client';

import type { LinkProps } from '@chakra-ui/react';
import { Link } from '@chakra-ui/react';
import { ExternalLink as ExternalLinkIcon } from 'lucide-react';

type Props = Omit<LinkProps, 'href' | 'rel' | 'target'> & {
  href: string;
  // Size of the trailing icon in pixels.
  iconSize?: number;
  // Turn the icon off for a link that is only a brand icon (a social link),
  // where the brand icon is the label and a second icon would be clutter.
  showIcon?: boolean;
};

// Every link that leaves the site goes through this: it opens in a new tab,
// with noopener and noreferrer so the new page cannot reach back, and shows a
// small "external site" icon after the text. The icon is decorative
// (aria-hidden), it inherits the link colour, and it has no space before it so
// it never wraps onto a line of its own.
export function ExternalLink({ children, href, iconSize = 10, showIcon = true, ...props }: Props) {
  return (
    <Link
      color="accent.fg"
      data-testid="ExternalLink"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      {...props}
    >
      {children}
      {showIcon ? (
        <ExternalLinkIcon
          aria-hidden
          size={iconSize}
          style={{ display: 'inline', flexShrink: 0, marginLeft: '0.3em', verticalAlign: 'middle' }}
        />
      ) : null}
    </Link>
  );
}
