import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import clsx from 'clsx';

interface TooltipProps {
  children: React.ReactNode;
  label?: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
  delayDuration?: number;
  container?: HTMLElement | null;
}

export default function Tooltip({
  children,
  label,
  side = 'top',
  delayDuration = 500,
  container,
}: TooltipProps) {
  if (!label) return <>{children}</>;

  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal container={container}>
          <TooltipPrimitive.Content
            side={side}
            sideOffset={6}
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
