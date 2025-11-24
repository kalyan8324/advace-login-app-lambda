import React from 'react';
import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, isLoading, ...props }) => {
  return (
    <button className="modern-button" disabled={isLoading} {...props}>
      {isLoading ? <span className="loader"></span> : children}
    </button>
  );
};
