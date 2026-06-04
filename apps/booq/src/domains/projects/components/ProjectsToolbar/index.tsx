import { type ChangeEvent, useState } from 'react';
import { SearchIcon } from 'lucide-react';

import { useTranslation } from '@booq/i18n';
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, ToggleGroup, ToggleGroupItem } from '@booq/ui';

import { useDebouncedCallback } from '@/hooks/useDebouncedCallback';

import { ALL_INDUSTRIES } from '../../constants';
import type { Project } from '../../types';

interface ProjectsToolbarProps {
  /** Committed (debounced) search term — used to seed the input. */
  search: string;
  onSearchChange: (value: string) => void;
  industry: Project['industry'];
  onIndustryChange: (value: Project['industry']) => void;
  /** Industry options, including `ALL_INDUSTRIES` first. */
  industries: Project['industry'][];
  /** Number of projects matching the current search/filter. */
  resultCount: number;
}

const SEARCH_DEBOUNCE_MS = 250;

export function ProjectsToolbar({
  search,
  onSearchChange,
  industry,
  onIndustryChange,
  industries,
  resultCount,
}: ProjectsToolbarProps) {
  const { t } = useTranslation();
  const [inputValue, setInputValue] = useState(search);

  // Light debounce: keep the input responsive, commit to the filter after a pause.
  const debouncedSearch = useDebouncedCallback(
    (value: string): void => onSearchChange(value.trim()),
    SEARCH_DEBOUNCE_MS
  );

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
    debouncedSearch(event.target.value);
  };

  const handleIndustryChange = (value: string): void => {
    // ToggleGroup emits '' when the active item is toggled off — ignore it.
    if (value) onIndustryChange(value);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <InputGroup className="w-full max-w-xs">
        <InputGroupAddon align="inline-start">
          <InputGroupText>
            <SearchIcon className="size-4" />
          </InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          value={inputValue}
          onChange={handleSearchChange}
          placeholder={t('projects.search.placeholder')}
          aria-label={t('projects.search.placeholder')}
        />
      </InputGroup>

      <ToggleGroup type="single" value={industry} onValueChange={handleIndustryChange} className="flex-wrap">
        {industries.map((option) => (
          <ToggleGroupItem key={option} value={option} size="sm">
            {option === ALL_INDUSTRIES ? t('projects.filter.all') : option}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <span className="ml-auto text-body-small text-muted-foreground tabular-nums">
        {t('projects.count', { count: resultCount })}
      </span>
    </div>
  );
}
