import React from "react";

// Lightweight placeholder Toaster component to avoid requiring 'sonner' in dev
type ToasterProps = {
  children?: React.ReactNode;
};

const Toaster = ({ children }: ToasterProps) => {
  return (
    <div aria-live="polite" className="toaster-placeholder">
      {children}
    </div>
  );
};

export { Toaster };
