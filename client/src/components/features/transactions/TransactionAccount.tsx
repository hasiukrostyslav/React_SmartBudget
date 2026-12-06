import ColorfulIcon from '@/components/ui/icons/ColorfulIcon';
import Icon from '@/components/ui/icons/Icon';

export default function TransactionAccount({
  paymentMethod,
}: {
  paymentMethod: string;
}) {
  return (
    <div className="flex items-center gap-2 px-1.5">
      {paymentMethod === 'Cash' ? (
        <Icon name="banknote" />
      ) : (
        <ColorfulIcon name="Mastercard" className="w-8" />
      )}

      <span>{paymentMethod}</span>
    </div>
  );
}
