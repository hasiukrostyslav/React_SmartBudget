import type { TransactionItem } from '@/types/types';

import { useDeleteTransaction } from '@/hooks/useTransactionMutations';

import CopyTransactionForm from '@/components/forms/CopyTransactionForm';
import DeleteForm from '@/components/forms/DeleteForm';
import TransactionForm from '@/components/forms/TransactionForm';

import IconButton from '../../buttons/IconButton';
import ModalTrigger from '../../modals/ModalTrigger';

interface TransactionActionButtonsProps {
  item: TransactionItem;
}

export default function TransactionActionButtons({
  item,
}: TransactionActionButtonsProps) {
  const { mutateAsync: deleteOne, isPending } = useDeleteTransaction();

  return (
    <>
      <div className="flex text-slate-500 dark:text-slate-300">
        <ModalTrigger
          renderTrigger={(open) => (
            <IconButton
              iconName="copy"
              shape="square"
              variant="ghost"
              size={14}
              onClick={open}
              tooltipLabel="Copy transaction"
            />
          )}
          renderContent={(close) => (
            <CopyTransactionForm sourceTransaction={item} onClose={close} />
          )}
        />
        <ModalTrigger
          modalWidth="lg"
          renderTrigger={(open) => (
            <IconButton
              iconName="edit"
              shape="square"
              variant="ghost"
              size={14}
              onClick={open}
              tooltipLabel="Edit transaction"
            />
          )}
          renderContent={(close) => (
            <TransactionForm mode="edit" item={item} onClose={close} />
          )}
        />

        <ModalTrigger
          renderTrigger={(open) => (
            <IconButton
              iconName="delete"
              shape="square"
              variant="ghost"
              size={14}
              onClick={open}
              tooltipLabel="Delete transaction"
            />
          )}
          renderContent={(close) => (
            <DeleteForm
              onClose={close}
              itemType="transaction"
              items={[item]}
              isSubmitting={isPending}
              onSubmit={() => deleteOne(item.transactionId)}
            />
          )}
        />
      </div>
    </>
  );
}
