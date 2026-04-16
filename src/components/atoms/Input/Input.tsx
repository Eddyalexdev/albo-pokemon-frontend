import type { InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import styles from './Input.module.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export function Input({ className, error, ...props }: InputProps) {
  return (
    <input
      className={clsx(styles.input, error && styles.hasError, className)}
      {...props}
    />
  );
}