import clsx from 'clsx';

import type { IconName } from '@/types/types';

import {
  OperationType,
  TRANSACTION_CATEGORIES,
  type TransactionCategories,
} from '@/lib/constants/enums';
import { TRANSACTION_CATEGORIES_CONFIG } from '@/lib/constants/transactions';
import { useSearchInput } from '@/hooks/useSearchInput';
import { useSelectValue } from '@/hooks/useSelectValue';
import { useTheme } from '@/hooks/useTheme';
import { useToast } from '@/hooks/useToast';
import { useChangeTransactionCategory } from '@/hooks/useTransactionMutations';

import RadioCard from '@/components/ui/controls/RadioCard';
import EmptySearchResult from '@/components/ui/feedback/EmptySearchResult';
import Input from '@/components/ui/inputs/Input';
import ModalFieldLabel from '@/components/ui/overlays/ModalFieldLabel';
import ModalFieldWrapper from '@/components/ui/overlays/ModalFieldWrapper';
import ModalFooter from '@/components/ui/overlays/ModalFooter';
import ModalHeader from '@/components/ui/overlays/ModalHeader';

interface EditTransactionCategoryFormProps {
  onClose: () => void;
  onSuccess?: () => void;
  selectedItems: {
    id: string;
    category: TransactionCategories;
  }[];
}

export default function EditTransactionCategoryForm({
  onClose,
  onSuccess,
  selectedItems,
}: EditTransactionCategoryFormProps) {
  const { theme } = useTheme();
  const { selectedValue, handleSelect } = useSelectValue();
  const { searchQuery, role, handleChange, handleClear } = useSearchInput({});
  const { mutateAsync: changeCategory, isPending } =
    useChangeTransactionCategory();
  const { toastSuccess, toastError } = useToast();

  const initialValue = [...new Set(selectedItems.map((el) => el.category))];
  // Category keys and the lowercased descriptions are compared against a
  // lowercased query, so "Pet" and "CAFE" match like "pet" and "cafe" do.
  const query = searchQuery.trim().toLowerCase();
  const filteredCategories = TRANSACTION_CATEGORIES.filter(
    (el) =>
      query.length === 0 ||
      el.replaceAll('_', ' ').includes(query) ||
      TRANSACTION_CATEGORIES_CONFIG[el].text.description
        .toLowerCase()
        .includes(query),
  ).toSorted();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // mutateAsync rejects on failure. Catching keeps the dialog open with an
    // error toast instead of leaking an unhandled rejection.
    try {
      await changeCategory({
        ids: selectedItems.map((el) => el.id),
        category: selectedValue as TransactionCategories,
      });
    } catch {
      toastError(OperationType.EDIT, 'Transaction');
      return;
    }

    onSuccess?.();
    onClose();
    toastSuccess(OperationType.EDIT, 'Transaction');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={clsx('flex min-w-84 flex-col dark:text-slate-400')}
    >
      <ModalHeader
        operationType="editCategory"
        itemType="transaction"
        onClose={onClose}
      />

      <section className="px-6 py-5">
        <p className="mb-4">
          Update the {selectedItems.length} transaction's category to reflect
          its current state. Changes will appear in the transaction history and
          related records.
        </p>

        <ModalFieldWrapper>
          <ModalFieldLabel label="New category" />
          <Input
            name="search"
            placeholder="Search categories..."
            iconName="search"
            padding="md"
            value={searchQuery}
            onChange={handleChange}
            onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
            trailingButton={{ role, onClick: handleClear }}
          />

          <div
            className={clsx(
              'mt-2 grid h-72 grid-cols-2 gap-3 pr-2',
              'scrollbar auto-rows-min overflow-y-auto',
              theme === 'dark' ? 'scrollbar-dark' : '',
              filteredCategories.length === 0 ? 'place-content-center' : '',
            )}
          >
            {filteredCategories.length === 0 ? (
              <EmptySearchResult
                category="category"
                query={searchQuery}
                onClick={handleClear}
              />
            ) : (
              filteredCategories.map((category) => {
                const item = TRANSACTION_CATEGORIES_CONFIG[category];

                return (
                  <RadioCard
                    key={category}
                    option={category}
                    selectedValue={selectedValue}
                    onSelect={handleSelect}
                    iconName={item.icon as IconName}
                    text={item.text}
                    styleConfig={item.style}
                    isCurrent={
                      initialValue.length === 1 && initialValue[0] === category
                    }
                  />
                );
              })
            )}
          </div>
        </ModalFieldWrapper>
      </section>

      <ModalFooter
        operationType={OperationType.EDIT}
        itemType="transaction"
        disabled={
          isPending ||
          !selectedValue ||
          (initialValue.length === 1 && initialValue[0] === selectedValue)
        }
        isSubmitting={isPending}
        onClose={onClose}
      />
    </form>
  );
}
