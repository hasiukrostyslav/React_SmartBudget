import { useState } from 'react';

import type { ButtonRole } from '@/lib/constants/enums';

export function usePasswordVisibility() {
  const [isVisible, setIsVisible] = useState(false);

  const buttonRole: ButtonRole = isVisible ? 'hidePassword' : 'showPassword';

  const toggleVisibility = () => setIsVisible((visible) => !visible);

  return { buttonRole, toggleVisibility, isVisible };
}
