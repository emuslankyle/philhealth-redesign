import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

export type ActionRowTone = 'primary' | 'secondary' | 'accent' | 'on-dark' | 'on-dark-muted';

interface BaseProps {
  children: ReactNode;
  tone?: ActionRowTone;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
  leadingBack?: boolean;
}

interface ButtonActionProps extends BaseProps {
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  to?: never;
  href?: never;
}

interface RouteActionProps extends BaseProps {
  to: string;
  onClick?: () => void;
  href?: never;
  type?: never;
}

interface AnchorActionProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
  to?: never;
  type?: never;
}

export type ActionRowButtonProps = ButtonActionProps | RouteActionProps | AnchorActionProps;

const toneClassMap: Record<ActionRowTone, string> = {
  primary: 'action-row--primary',
  secondary: 'action-row--secondary',
  accent: 'action-row--accent',
  'on-dark': 'action-row--on-dark',
  'on-dark-muted': 'action-row--on-dark-muted',
};

export function ActionRowButton(props: ActionRowButtonProps) {
  const {
    children,
    tone = 'primary',
    className = '',
    disabled = false,
    ariaLabel,
    leadingBack = false,
  } = props;

  const classes = `action-row ${toneClassMap[tone]} ${className}`.trim();

  const inner = leadingBack ? (
    <>
      <ChevronLeftIcon className="action-row__chevron action-row__chevron--back" />
      <span className="action-row__label">{children}</span>
    </>
  ) : (
    <>
      <span className="action-row__label">{children}</span>
      <ChevronRightIcon className="action-row__chevron" />
    </>
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link
        to={props.to}
        onClick={props.onClick}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        className={classes}
      >
        {inner}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const isHttp = /^https?:\/\//i.test(props.href);
    const openExternal = props.external ?? isHttp;
    return (
      <a
        href={props.href}
        onClick={props.onClick}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        target={openExternal ? '_blank' : undefined}
        rel={openExternal ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {inner}
    </button>
  );
}

export function ActionRowGroup({
  children,
  flush = false,
  className = '',
}: {
  children: ReactNode;
  flush?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`action-row-group ${flush ? 'action-row-group--flush' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export function ActionRowStack({
  children,
  flush = false,
  className = '',
}: {
  children: ReactNode;
  flush?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`action-row-stack ${flush ? 'action-row-stack--flush' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
