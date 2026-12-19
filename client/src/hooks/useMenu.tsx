import { useEffect, useRef, useState } from 'react';

import { useLocation } from 'react-router';

export function useMenu() {
  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const [prevLocation, setPrevLocation] = useState(location);

  if (prevLocation !== location) {
    setPrevLocation(location);
    setIsMenuOpened(false);
  }

  // Close by click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpened(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleOpened = () => setIsMenuOpened((opened) => !opened);
  const handleOpen = () => setIsMenuOpened(true);
  const handleClose = () => setIsMenuOpened(false);

  return { menuRef, isMenuOpened, handleToggleOpened, handleOpen, handleClose };
}
