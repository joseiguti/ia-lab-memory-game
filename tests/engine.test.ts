import { describe, expect, it } from 'vitest';
import { createGameState, hasPendingResolution, revealCard, resolveTurn } from '../src/game/engine';

describe('memory game engine', () => {
  it('crea un tablero con parejas duplicadas', () => {
    const state = createGameState(['A', 'B'], () => 0);

    expect(state.cards).toHaveLength(4);
    expect(state.totalPairs).toBe(2);
    expect(state.cards.filter((card) => card.value === 'A')).toHaveLength(2);
    expect(state.cards.filter((card) => card.value === 'B')).toHaveLength(2);
  });

  it('permite revelar solo dos cartas por turno', () => {
    let state = createGameState(['A', 'B'], () => 0);

    state = revealCard(state, state.cards[0].id);
    state = revealCard(state, state.cards[1].id);
    const afterThirdSelection = revealCard(state, state.cards[2].id);

    expect(afterThirdSelection).toBe(state);
    expect(afterThirdSelection.flippedIds).toHaveLength(2);
    expect(afterThirdSelection.moves).toBe(1);
    expect(hasPendingResolution(afterThirdSelection)).toBe(true);
  });

  it('mantiene visibles las cartas acertadas y registra victoria', () => {
    let state = createGameState(['A'], () => 0);

    state = revealCard(state, state.cards[0].id);
    state = revealCard(state, state.cards[1].id);
    state = resolveTurn(state);

    expect(state.cards.every((card) => card.matched)).toBe(true);
    expect(state.status).toBe('won');
    expect(state.matchedPairs).toBe(1);
    expect(state.lockBoard).toBe(false);
  });

  it('oculta nuevamente las cartas cuando no coinciden', () => {
    let state = createGameState(['A', 'B'], () => 0);

    state = revealCard(state, state.cards[0].id);
    state = revealCard(state, state.cards[2].id);
    state = resolveTurn(state);

    expect(state.cards[0].revealed).toBe(false);
    expect(state.cards[2].revealed).toBe(false);
    expect(state.flippedIds).toHaveLength(0);
    expect(state.lockBoard).toBe(false);
  });
});
