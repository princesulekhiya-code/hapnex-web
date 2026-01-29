import React from 'react';
import clsx from 'clsx';

type Variant = 'primary' | 'ghost';
type Size = 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  href,
  children,
  className,
  variant = 'primary',
  size = 'md',
  icon,
  ...rest
}) => {
  const classes = clsx(
    'btn',
    variant === 'primary' ? 'btn-primary' : 'btn-ghost',
    size === 'lg' && 'text-lg px-6 py-3',
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes} {...(rest as any)}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
      {icon}
    </button>
  );
};

export default Button;
