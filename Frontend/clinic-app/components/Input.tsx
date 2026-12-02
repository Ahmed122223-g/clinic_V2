import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  variant?: 'default' | 'email';
  message?: string;
  id: string;
}

const Input: React.FC<InputProps> = ({
  label,
  variant = 'default',
  message,
  id,
  className,
  ...rest
}) => {
  const baseStyles =
    'block w-full px-4 py-2 mt-2 border focus:outline-none focus:ring';
  let variantStyles = '';

  switch (variant) {
    case 'default':
      variantStyles = 'border-gray-300 border rounded-md hover:border-green-500 focus:border-green-500 focus:ring-2 focus:ring-green-500';
      break;
      case 'email':
      variantStyles = 'border border-orange-500 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-300';
      break;
  }

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`${baseStyles} ${variantStyles} ${className}`}
        aria-describedby={message ? `${id}-message` : undefined}
        {...rest}
      />
    </div>
  );
};

export default Input;