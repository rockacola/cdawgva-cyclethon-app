import type { NameType, Payload, ValueType } from 'recharts/types/component/DefaultTooltipContent';
import type { TooltipProps } from 'recharts/types/component/Tooltip';

import type { ActivityBucket } from '@/hooks/useActivityBuckets';
import { useCurrencyPrefix } from '@/hooks/useCurrencyPrefix';
import { useTranslations } from '@/hooks/useTranslations';
import { formatAmountParts } from '@/lib/donationUtils';

type Props = TooltipProps<ValueType, NameType> & {
  bg: string;
  borderColor: string;
  endLabel: string;
  payload?: readonly Payload<ValueType, NameType>[];
  textColor: string;
};

export function DonationBarChartTooltip({
  active,
  bg,
  borderColor,
  endLabel,
  payload,
  textColor,
}: Props) {
  const t = useTranslations('dayPage');
  const currencyPrefix = useCurrencyPrefix();

  if (!active || !payload?.length) {
    return null;
  }

  const entry = payload[0]?.payload as ActivityBucket | undefined;
  if (!entry) {
    return null;
  }

  const { whole } = formatAmountParts(entry.amountCent, currencyPrefix);

  return (
    <div
      data-testid="DonationBarChartTooltip"
      style={{
        background: bg,
        border: `1px solid ${borderColor}`,
        borderRadius: 12,
        boxShadow: 'var(--chakra-shadows-floating)',
        color: textColor,
        fontSize: 12,
        padding: '8px 12px',
      }}
    >
      <div style={{ marginBottom: 6, opacity: 0.7 }}>
        {entry.label}–{endLabel}
      </div>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'space-between' }}>
        <span>
          {t(entry.count === 1 ? 'donationCount' : 'donationCountPlural', { count: entry.count })}
        </span>
        <span>{whole}</span>
      </div>
    </div>
  );
}
