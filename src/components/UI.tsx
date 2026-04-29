import React, { ReactNode } from "react";
import { Link } from "wouter";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
  children: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className = '', href, children, ...props }: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-200 outline-none rounded-sm disabled:opacity-50';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-dark shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5',
    secondary: 'bg-secondary text-primary hover:bg-primary/10',
    outline: 'border-2 border-primary text-primary hover:bg-primary/5',
    ghost: 'text-slate-600 hover:text-primary hover:bg-slate-50'
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base'
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    if (href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('#')) {
      return (
        <a href={href} className={classes} {...(props as any)}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...(props as any)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as any)}>
      {children}
    </button>
  );
}

export function Section({ children, className = '', id }: { children: ReactNode, className?: string, id?: string }) {
  return (
    <section id={id} className={`py-20 md:py-32 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
