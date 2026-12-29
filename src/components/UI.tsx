import React, { ReactNode } from "react";
import { Link } from "wouter";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'onDark' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
  children: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className = '', href, children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-semibold outline-none transition-colors duration-150';

  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    onDark: 'bg-paper text-ink hover:bg-paper-2',
    outline: 'border border-ink text-ink hover:bg-ink hover:text-paper',
    text: 'text-ink underline underline-offset-4 decoration-2 decoration-signal hover:decoration-ink px-0',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-base',
  };

  const classes = `${base} ${variants[variant]} ${variant === 'text' ? '' : sizes[size]} ${className}`;

  if (href) {
    if (href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('#')) {
      return <a href={href} className={classes} {...(props as any)}>{children}</a>;
    }
    return <Link href={href} className={classes} {...(props as any)}>{children}</Link>;
  }

  return <button className={classes} {...(props as any)}>{children}</button>;
}

export function Section({ children, className = '', id }: { children: ReactNode, className?: string, id?: string }) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {children}
      </div>
    </section>
  );
}
