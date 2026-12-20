import { PAGES } from '@/lib/constants/enums';
import { EMPTY_STATE_TEXT } from '@/lib/constants/text';

import Button from '@/components/ui/buttons/Button';
import EmptyState from '@/components/ui/feedback/EmptyState';
import Icon from '@/components/ui/icons/Icon';

export default function DashboardPage() {
  const { header, description, cta } = EMPTY_STATE_TEXT.DASHBOARD;

  return (
    <EmptyState
      page={PAGES.DASHBOARD}
      header={header}
      description={description}
    >
      <Button size="cta" variant="primary">
        <Icon name="plus" size={18} />
        {cta.primaryLabel}
      </Button>
      <Button size="cta" variant="secondary">
        <Icon name="plus" size={18} />
        {cta.secondaryLabel}
      </Button>
    </EmptyState>
  );
}
