import { useEffect } from 'react';

const useOnBackButtonPress = (handleBackPress: () => void) => {
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
    const handlePopState = (event: any) => {
      handleBackPress();
    };

    // Add event listener for popstate
    window.addEventListener('popstate', handlePopState);

    // Clean up the event listener on unmount
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [handleBackPress]);
};

export default useOnBackButtonPress;
