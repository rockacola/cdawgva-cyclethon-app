'use client';

import { Box, Flex, Grid, Input, Text } from '@chakra-ui/react';
import { useState } from 'react';

import { DonationFeedMobile } from '@/components/DonationFeedMobile';
import { PageContainer } from '@/components/PageContainer';
import { PageHeader } from '@/components/PageHeader';
import { SearchResultRow } from '@/components/SearchResultRow';
import { useDonations } from '@/contexts/DonationsContext';
import { useDonationsPolling } from '@/hooks/useDonationsPolling';
import { useTranslations } from '@/hooks/useTranslations';
import {
  DONATION_REFETCH_INTERVAL,
  SEARCH_PAGE_SIZES,
  SEARCH_PAGE_SIZE_DEFAULT,
} from '@/lib/constants';
import { SORT_OPTIONS, sortDonations } from '@/lib/donationUtils';
import type { SortOption } from '@/lib/donationUtils';

export function DonationSearcher() {
  const t = useTranslations('donationSearch');
  const { donations } = useDonations();
  useDonationsPolling(DONATION_REFETCH_INTERVAL);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(SEARCH_PAGE_SIZE_DEFAULT);
  const [filterAmountMax, setFilterAmountMax] = useState('');
  const [filterAmountMin, setFilterAmountMin] = useState('');
  const [filterText, setFilterText] = useState('');
  const [sort, setSort] = useState<SortOption>('newest');

  function handleFilterChange(value: string) {
    setFilterText(value);
    setPage(1);
  }

  function handleAmountMinChange(value: string) {
    setFilterAmountMin(value);
    setPage(1);
  }

  function handleAmountMaxChange(value: string) {
    setFilterAmountMax(value);
    setPage(1);
  }

  function handleSortChange(value: SortOption) {
    setSort(value);
    setPage(1);
  }

  function handlePageSizeChange(size: number) {
    setPageSize(size);
    setPage(1);
  }

  function clearFilters() {
    setFilterText('');
    setFilterAmountMin('');
    setFilterAmountMax('');
    setPage(1);
  }

  const needle = filterText.length > 1 ? filterText.toLowerCase() : '';
  const minCent = filterAmountMin !== '' ? parseFloat(filterAmountMin) * 100 : null;
  const maxCent = filterAmountMax !== '' ? parseFloat(filterAmountMax) * 100 : null;

  const filtered = donations.filter((d) => {
    if (needle) {
      const matchesText =
        d.donor_name.toLowerCase().includes(needle) ||
        (d.donor_comment ?? '').toLowerCase().includes(needle);
      if (!matchesText) {
        return false;
      }
    }
    if (minCent !== null && d.amount_cent < minCent) {
      return false;
    }
    if (maxCent !== null && d.amount_cent > maxCent) {
      return false;
    }
    return true;
  });

  const sorted = sortDonations(filtered, sort);
  const totalPages = Math.ceil(sorted.length / pageSize);
  const paginated = sorted.slice((page - 1) * pageSize, page * pageSize);

  const isFiltered = needle || minCent !== null || maxCent !== null;

  const activeChips = [
    needle && {
      label: `"${filterText}"`,
      onRemove: () => {
        setFilterText('');
        setPage(1);
      },
    },
    minCent !== null && {
      label: `≥ $${filterAmountMin}`,
      onRemove: () => {
        setFilterAmountMin('');
        setPage(1);
      },
    },
    maxCent !== null && {
      label: `≤ $${filterAmountMax}`,
      onRemove: () => {
        setFilterAmountMax('');
        setPage(1);
      },
    },
  ].filter(Boolean) as { label: string; onRemove: () => void }[];

  return (
    <Box data-testid="DonationSearcher">
      {/* ── Page header ───────────────────────────── */}
      <PageHeader tone="tint">
        <Text mb={4} textStyle="label">
          {t('sectionLabel')}
        </Text>

        <Text as="h1" textStyle="display">
          {t('headline')}{' '}
          <Box as="em" color="accent.fg" fontStyle="normal">
            {t('headlineAccent')}
          </Box>
        </Text>

        <Text maxW="2xl" mt={5} textStyle="body">
          {t('description')}
        </Text>
      </PageHeader>
      <PageContainer>
        {/* ── Filter bar ────────────────────────────── */}
        <Box layerStyle="card" mt={{ base: 8, md: 10 }}>
          <Grid gap={3} gridTemplateColumns={{ base: '1fr', md: '2fr 1fr 1fr' }}>
            <Box>
              <Text mb={1.5} textStyle="labelMuted">
                {t('keywordLabel')}
              </Text>
              <Input
                bg="bg"
                borderColor="border.control"
                borderRadius="control"
                onChange={(e) => handleFilterChange(e.target.value)}
                placeholder={t('searchPlaceholder')}
                size="sm"
                value={filterText}
              />
            </Box>
            <Box>
              <Text mb={1.5} textStyle="labelMuted">
                {t('minLabel')}
              </Text>
              <Input
                bg="bg"
                borderColor="border.control"
                borderRadius="control"
                min={0}
                onChange={(e) => handleAmountMinChange(e.target.value)}
                placeholder={t('minAmount')}
                size="sm"
                type="number"
                value={filterAmountMin}
              />
            </Box>
            <Box>
              <Text mb={1.5} textStyle="labelMuted">
                {t('maxLabel')}
              </Text>
              <Input
                bg="bg"
                borderColor="border.control"
                borderRadius="control"
                min={0}
                onChange={(e) => handleAmountMaxChange(e.target.value)}
                placeholder={t('maxAmount')}
                size="sm"
                type="number"
                value={filterAmountMax}
              />
            </Box>
          </Grid>

          {activeChips.length > 0 && (
            <Flex align="center" flexWrap="wrap" gap={2} mt={4}>
              <Text textStyle="labelMuted">{t('activeFiltersLabel')}</Text>
              {activeChips.map(({ label, onRemove }) => (
                <Box
                  _hover={{ bg: 'tint.peachStrong' }}
                  cursor="pointer"
                  key={label}
                  layerStyle="chip"
                  onClick={onRemove}
                  textStyle="labelPlain"
                >
                  {label} ✕
                </Box>
              ))}
              <Box flex={1} />
              <Text
                _hover={{ color: 'fg' }}
                cursor="pointer"
                onClick={clearFilters}
                textStyle="label"
              >
                {t('clearAll')}
              </Text>
            </Flex>
          )}
        </Box>

        {/* ── Results summary + sort ─────────────────── */}
        <Box py={5}>
          <Flex align="baseline" flexWrap="wrap" gap={4} justify="space-between">
            <Box>
              <Text as="span" fontSize="2xl" textStyle="heading">
                {isFiltered
                  ? t('resultMatches', { count: sorted.length.toLocaleString() })
                  : t('resultDonations', { count: sorted.length.toLocaleString() })}
              </Text>
            </Box>

            <Flex align="center" flexWrap="wrap" gap={2}>
              <Text mr={1} textStyle="labelMuted">
                {t('sortLabel')}
              </Text>
              {SORT_OPTIONS.map((opt) => (
                <Box
                  _hover={sort === opt.value ? undefined : { bg: 'tint.peachStrong', color: 'fg' }}
                  cursor="pointer"
                  key={opt.value}
                  layerStyle={sort === opt.value ? 'chipActive' : 'chip'}
                  onClick={() => handleSortChange(opt.value)}
                  textStyle="labelPlain"
                  whiteSpace="nowrap"
                >
                  {t(opt.labelKey)}
                </Box>
              ))}
            </Flex>
          </Flex>
        </Box>

        {/* ── Results ───────────────────────────────── */}
        <Box py={{ base: 6, md: 8 }}>
          {/* Desktop table */}
          <Box display={{ base: 'none', md: 'block' }}>
            {/* Column headers */}
            <Grid
              bg="bg.subtle"
              borderRadius="control"
              gap={6}
              gridTemplateColumns="100px 180px 160px 1fr"
              px={3}
              py={2.5}
            >
              {[t('colAmount'), t('colDonor'), t('colWhen'), t('colComment')].map((col, i) => (
                <Text key={col} textAlign={i === 0 ? 'right' : 'left'} textStyle="labelMuted">
                  {col}
                </Text>
              ))}
            </Grid>

            {paginated.map((d) => (
              <SearchResultRow donation={d} key={d.id} />
            ))}

            {paginated.length === 0 && (
              <Text color="fg.subtle" mt={6} textStyle="caption">
                {t('noResults')}
              </Text>
            )}
          </Box>

          {/* Mobile list */}
          <Box display={{ base: 'block', md: 'none' }}>
            <DonationFeedMobile donations={paginated} />
          </Box>
        </Box>

        {/* ── Pagination ────────────────────────────── */}
        {totalPages > 1 && (
          <Box pb={6}>
            <Flex align="center" flexWrap="wrap" gap={4} justify="space-between">
              <Text color="fg.subtle" textStyle="caption">
                {t('pageOf', { page, total: totalPages })} ·{' '}
                {t('showing', {
                  from: (page - 1) * pageSize + 1,
                  to: Math.min(page * pageSize, sorted.length),
                })}
              </Text>

              <Flex align="center" gap={1}>
                <Box
                  _hover={page > 1 ? { bg: 'tint.peachStrong' } : undefined}
                  cursor={page > 1 ? 'pointer' : 'not-allowed'}
                  layerStyle="chip"
                  onClick={() => {
                    if (page > 1) {
                      setPage((p) => p - 1);
                    }
                  }}
                  opacity={page <= 1 ? 0.5 : 1}
                  textStyle="labelPlain"
                >
                  {t('prev')}
                </Box>
                <Box
                  _hover={page < totalPages ? { bg: 'tint.peachStrong' } : undefined}
                  cursor={page < totalPages ? 'pointer' : 'not-allowed'}
                  layerStyle="chip"
                  onClick={() => {
                    if (page < totalPages) {
                      setPage((p) => p + 1);
                    }
                  }}
                  opacity={page >= totalPages ? 0.5 : 1}
                  textStyle="labelPlain"
                >
                  {t('next')}
                </Box>
              </Flex>

              <Flex align="center" color="fg.subtle" gap={1.5} textStyle="caption">
                {SEARCH_PAGE_SIZES.map((n, i) => (
                  <Flex align="center" gap={1.5} key={n}>
                    {i > 0 && <Text>|</Text>}
                    <Text
                      _hover={n !== pageSize ? { color: 'fg' } : undefined}
                      color={n === pageSize ? 'fg' : undefined}
                      cursor={n !== pageSize ? 'pointer' : 'default'}
                      fontWeight={n === pageSize ? 'bold' : undefined}
                      onClick={() => handlePageSizeChange(n)}
                    >
                      {n}
                    </Text>
                  </Flex>
                ))}
                <Text ml={1}>{t('results')}</Text>
              </Flex>
            </Flex>
          </Box>
        )}
      </PageContainer>
    </Box>
  );
}
