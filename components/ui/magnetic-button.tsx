'use client';

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { use_magnetic } from '@/lib/use-magnetic';
import { cn } from '@/lib/cn';

type Variant = 'filled' | 'ghost';
type Size = 'md' | 'lg';

const variant_styles: Record<Variant, string> = {
  filled:
    'bg-accent_molten text-bg-base border border-accent_molten hover:bg-accent_glow hover:border-accent_glow',
  ghost:
    'bg-transparent text-text_primary border border-hairline_strong hover:border-accent_molten hover:text-accent_molten'
};

const size_styles: Record<Size, string> = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base'
};

type SharedProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  cursor_label?: string;
  children: ReactNode;
};

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    as?: 'button';
  };

type AnchorProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    as: 'a';
    href: string;
  };

export type MagneticButtonProps = ButtonProps | AnchorProps;

const build_class = (variant: Variant, size: Size, className?: string) =>
  cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-mono uppercase tracking-eyebrow font-medium',
    'transition-colors duration-300 ease-out will-change-transform select-none',
    'focus-visible:outline-offset-4',
    variant_styles[variant],
    size_styles[size],
    className
  );

export const MagneticButton = (props: MagneticButtonProps) => {
  const wrapper_ref = use_magnetic<HTMLDivElement>(0.32, 160);
  const inner_ref = use_magnetic<HTMLSpanElement>(0.18, 140);

  const {
    variant = 'filled',
    size = 'md',
    className,
    cursor_label,
    children
  } = props;

  const class_str = build_class(variant, size, className);

  const inner = (
    <span ref={inner_ref} className="inline-flex items-center gap-2 will-change-transform">
      {children}
    </span>
  );

  if (props.as === 'a') {
    const { as: _as, variant: _v, size: _s, className: _c, cursor_label: _cl, children: _ch, ...anchor_rest } = props;
    return (
      <div ref={wrapper_ref} className="inline-block will-change-transform">
        <a className={class_str} data-cursor-label={cursor_label} {...anchor_rest}>
          {inner}
        </a>
      </div>
    );
  }

  const { as: _as, variant: _v, size: _s, className: _c, cursor_label: _cl, children: _ch, ...btn_rest } = props;
  return (
    <div ref={wrapper_ref} className="inline-block will-change-transform">
      <button type="button" className={class_str} data-cursor-label={cursor_label} {...btn_rest}>
        {inner}
      </button>
    </div>
  );
};
