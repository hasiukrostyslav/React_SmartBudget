import clsx from 'clsx';

import SectionWrapper from '@/components/layout/SectionWrapper';
import IconButton from '@/components/ui/buttons/IconButton';
import ToolbarButton from '@/components/ui/buttons/ToolbarButton';

interface BulkToolbarProps {
  isShown: boolean;
  selectedNumber: number;
  isAllSelected: boolean;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  children: React.ReactNode;
}

export default function BulkToolbar({
  isShown,
  selectedNumber,
  isAllSelected,
  onSelectAll,
  onDeselectAll,
  children,
}: BulkToolbarProps) {
  return (
    <SectionWrapper
      className={clsx(
        'flex items-center text-sm',
        'fixed bottom-10 left-1/2 z-50 -translate-x-1/2 shadow-lg',
        !isShown ? 'hidden' : '',
      )}
    >
      <div
        className={clsx(
          'mr-2 flex gap-1 bg-blue-300/40 px-4 py-1 pr-3 dark:bg-blue-800/70',
          'rounded-md',
        )}
      >
        <span
          className={clsx(
            'grid h-5 min-w-5 place-content-center rounded-md px-2',
            'bg-blue-500 text-slate-100',
          )}
        >
          {selectedNumber}
        </span>
        <span className="text-blue-700 dark:text-blue-200">selected</span>
      </div>
      <div className="mr-3 flex items-center justify-center gap-3">
        <ToolbarButton
          iconName="select"
          iconSize={14}
          label="Select all"
          onClick={onSelectAll}
          disabled={isAllSelected}
        />
        {children}
      </div>
      <IconButton
        icon="close"
        size={14}
        shape="square"
        variant="ghost"
        label="Clear selection"
        onClick={onDeselectAll}
      />
    </SectionWrapper>
  );
}
