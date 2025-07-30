import React, { useState, useEffect } from 'react';
import NotSupported from './Components/NotSupported ';
import GlobalToast from './Components/GlobalToast';

export default function AppLayout({ children }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function checkScreen() {
      setIsMobile(window.innerWidth < 768);
    }

    checkScreen();
    window.addEventListener('resize', checkScreen);

    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  if (isMobile) {
    return <NotSupported />;
  }

  return (
    <div>
      {children}
      <GlobalToast />
    </div>
  );
}
