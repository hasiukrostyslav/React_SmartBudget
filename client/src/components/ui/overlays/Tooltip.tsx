import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import clsx from 'clsx';

interface TooltipProps {
  children: React.ReactNode;
  label?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  container?: HTMLElement | null;
}

const DELAY_DURATION = 100;

export default function Tooltip({
  children,
  label,
  side = 'top',
  container,
}: TooltipProps) {
  if (!label) return <>{children}</>;

  return (
    <TooltipPrimitive.Provider delayDuration={DELAY_DURATION}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal container={container}>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={14}
            avoidCollisions
            collisionPadding={8}
            className={clsx(
              'z-50 rounded-lg px-2 py-1 text-xs font-medium shadow-md',
              'bg-card-black-start text-card dark:text-card-black-start dark:bg-dark-heading',
            )}
          >
            {label}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
