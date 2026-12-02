import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'green' | 'orange';
  ariaLabel?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  className,
  ariaLabel,
  ...rest
}) => {
  const baseStyles =
    'font-medium text-white transition ease-in-out duration-150 focus:outline-none focus:ring-4 focus:ring-offset-2';
  let variantStyles = '';
  let focusStyles = '';

  switch (variant) {
    case 'primary':
      variantStyles = 'bg-primary hover:bg-primary-dark';
      focusStyles = 'focus:ring-primary-dark';
      break;
    case 'green':
      variantStyles = 'px-6 py-4 bg-gradient-to-r from-background-light via-green-500 to-background-dark hover:bg-gradient-to-br focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-center';
      focusStyles = 'focus:ring-secondary-dark';
      break;
      case 'orange':
      variantStyles = 'bg-orange-400 rounded-r-lg px-4 py-2 mt-2 mb-4 hover:text-orange-800 transition duration-300';
      focusStyles = 'focus:ring-orange-300';
      break;
  }

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${focusStyles} ${className}`}
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;