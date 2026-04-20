import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PokemonStatsModal } from './PokemonStatsModal';
import type { Pokemon } from '@/domain/types/types';

const mockPokemon: Pokemon = {
  id: 25,
  name: 'Pikachu',
  type: ['Electric'],
  hp: 100,
  maxHp: 100,
  attack: 55,
  defense: 40,
  speed: 90,
  sprite: 'pikachu.png',
  defeated: false,
};

describe('PokemonStatsModal', () => {
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders pokemon name', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    expect(screen.getByText('Pikachu #025')).toBeInTheDocument();
  });

  it('renders pokemon sprite with alt text', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    const sprite = screen.getByAltText('Pikachu');
    expect(sprite).toBeInTheDocument();
    expect(sprite).toHaveAttribute('src', 'pikachu.png');
  });

  it('renders pokemon types', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    expect(screen.getByText('Electric')).toBeInTheDocument();
  });

  it('renders all stats (HP, ATK, DEF, SPD)', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    expect(screen.getByText('HP')).toBeInTheDocument();
    expect(screen.getByText('ATK')).toBeInTheDocument();
    expect(screen.getByText('DEF')).toBeInTheDocument();
    expect(screen.getByText('SPD')).toBeInTheDocument();
  });

  it('renders stat values correctly', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    // HP shows 100/100 (value with max)
    expect(screen.getByText('100/100')).toBeInTheDocument();
    // ATK shows 55
    expect(screen.getByText('55')).toBeInTheDocument();
    // DEF shows 40
    expect(screen.getByText('40')).toBeInTheDocument();
    // SPD shows 90
    expect(screen.getByText('90')).toBeInTheDocument();
  });

  it('close button calls onClose', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    const closeButton = screen.getByRole('button', { name: 'Cerrar' });
    fireEvent.click(closeButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('Escape key calls onClose', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('click on backdrop calls onClose', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    // The backdrop has role="presentation"
    const backdrop = document.querySelector('[role="presentation"]');
    fireEvent.click(backdrop!);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('click on modal content does NOT call onClose (stopPropagation)', () => {
    render(<PokemonStatsModal pokemon={mockPokemon} onClose={mockOnClose} />);

    // The modal content is the inner div with role="dialog"
    const modalContent = screen.getByRole('dialog');
    fireEvent.click(modalContent);

    expect(mockOnClose).not.toHaveBeenCalled();
  });
});
