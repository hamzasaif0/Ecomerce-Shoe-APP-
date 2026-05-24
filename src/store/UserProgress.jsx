import { createContext, useState } from "react";

const UserProgress = createContext({
  progress: '',
  hideCart: () => {},
  showCart: () => {},
  showCheckout: () => {},
  hideChekout: () => {}
});

export const UserProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState('');

  function showCart() {
    setProgress("cart");
  }

  function hideCart() {
    setProgress('');
  }

  function showCheckout() {
   console.log("Hello");
    setProgress('checkout');
  }

  function hideChekout() {
    setProgress('');
  }

  const proressctx = {
    progress,
    hideCart,
    showCart,
    showCheckout,
    hideChekout
  };

  return (
    <UserProgress.Provider value={proressctx}>
      {children}
    </UserProgress.Provider>
  );
};

export default UserProgress;
