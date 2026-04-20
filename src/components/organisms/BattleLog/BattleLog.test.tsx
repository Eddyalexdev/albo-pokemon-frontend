import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BattleLog } from './BattleLog';
import type { LogEntry } from '@/features/battle/store';

describe('BattleLog', () => {
  const mockRef = { current: null };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows empty state text when log is empty', () => {
    render(<BattleLog log={[]} ref={mockRef} />);

    expect(screen.getByText('Esperando acción…')).toBeInTheDocument();
  });

  it('does not show empty state when log has entries', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'turn', message: 'Pikachu attacks!' },
    ];

    render(<BattleLog log={logEntries} ref={mockRef} />);

    expect(screen.queryByText('Esperando acción…')).not.toBeInTheDocument();
  });

  it('renders log entry messages', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'turn', message: 'Turn 1 · Pikachu → Bulbasaur: 25 dmg (HP 75/100)' },
      { id: 2, kind: 'defeated', message: 'Bulbasaur was defeated!' },
    ];

    render(<BattleLog log={logEntries} ref={mockRef} />);

    expect(screen.getByText('Turn 1 · Pikachu → Bulbasaur: 25 dmg (HP 75/100)')).toBeInTheDocument();
    expect(screen.getByText('Bulbasaur was defeated!')).toBeInTheDocument();
  });

  it('renders multiple log entries', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'turn', message: 'Message 1' },
      { id: 2, kind: 'defeated', message: 'Message 2' },
      { id: 3, kind: 'entered', message: 'Message 3' },
      { id: 4, kind: 'battle_start', message: 'Message 4' },
      { id: 5, kind: 'battle_end', message: 'Message 5' },
      { id: 6, kind: 'info', message: 'Message 6' },
    ];

    render(<BattleLog log={logEntries} ref={mockRef} />);

    expect(screen.getByText('Message 1')).toBeInTheDocument();
    expect(screen.getByText('Message 2')).toBeInTheDocument();
    expect(screen.getByText('Message 3')).toBeInTheDocument();
    expect(screen.getByText('Message 4')).toBeInTheDocument();
    expect(screen.getByText('Message 5')).toBeInTheDocument();
    expect(screen.getByText('Message 6')).toBeInTheDocument();
  });

  it('renders turn entries', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'turn', message: 'Turn 1 message' },
    ];

    const { container } = render(<BattleLog log={logEntries} ref={mockRef} />);

    // The log line should exist somewhere in the container
    expect(container.querySelector('[class*="logLine"]')).toBeTruthy();
  });

  it('renders defeated entries', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'defeated', message: 'Defeated message' },
    ];

    render(<BattleLog log={logEntries} ref={mockRef} />);

    expect(screen.getByText('Defeated message')).toBeInTheDocument();
  });

  it('renders entered entries', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'entered', message: 'Entered message' },
    ];

    render(<BattleLog log={logEntries} ref={mockRef} />);

    expect(screen.getByText('Entered message')).toBeInTheDocument();
  });

  it('renders battle_start entries', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'battle_start', message: 'Battle started!' },
    ];

    render(<BattleLog log={logEntries} ref={mockRef} />);

    expect(screen.getByText('Battle started!')).toBeInTheDocument();
  });

  it('renders battle_end entries', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'battle_end', message: 'Battle ended!' },
    ];

    render(<BattleLog log={logEntries} ref={mockRef} />);

    expect(screen.getByText('Battle ended!')).toBeInTheDocument();
  });

  it('renders info entries', () => {
    const logEntries: LogEntry[] = [
      { id: 1, kind: 'info', message: 'Info message' },
    ];

    render(<BattleLog log={logEntries} ref={mockRef} />);

    expect(screen.getByText('Info message')).toBeInTheDocument();
  });
});
