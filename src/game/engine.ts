export interface Card {
  id: string;
  value: string;
  revealed: boolean;
  matched: boolean;
}

export interface GameState {
  cards: Card[];
  flippedIds: string[];
  lockBoard: boolean;
  moves: number;
  status: 'playing' | 'won';
  totalPairs: number;
  matchedPairs: number;
}

export function createGameState(values: string[], randomFn: () => number = Math.random): GameState {
  const cards = shuffle(
    values.flatMap((value, index) => [
      createCard(`${index}-a`, value),
      createCard(`${index}-b`, value),
    ]),
    randomFn
  );

  return {
    cards,
    flippedIds: [],
    lockBoard: false,
    moves: 0,
    status: 'playing',
    totalPairs: values.length,
    matchedPairs: 0,
  };
}

export function revealCard(state: GameState, cardId: string): GameState {
  if (state.lockBoard || state.status === 'won') {
    return state;
  }

  const card = state.cards.find((item) => item.id === cardId);

  if (!card || card.revealed || card.matched || state.flippedIds.length >= 2) {
    return state;
  }

  const cards = state.cards.map((item) =>
    item.id === cardId ? { ...item, revealed: true } : item
  );
  const flippedIds = [...state.flippedIds, cardId];
  const lockBoard = flippedIds.length === 2;

  return {
    ...state,
    cards,
    flippedIds,
    lockBoard,
    moves: lockBoard ? state.moves + 1 : state.moves,
  };
}

export function resolveTurn(state: GameState): GameState {
  if (state.flippedIds.length !== 2) {
    return state;
  }

  const [firstId, secondId] = state.flippedIds;
  const firstCard = state.cards.find((item) => item.id === firstId);
  const secondCard = state.cards.find((item) => item.id === secondId);

  if (!firstCard || !secondCard) {
    return {
      ...state,
      flippedIds: [],
      lockBoard: false,
    };
  }

  if (firstCard.value === secondCard.value) {
    const cards = state.cards.map((item) =>
      item.id === firstId || item.id === secondId ? { ...item, matched: true } : item
    );
    const matchedPairs = state.matchedPairs + 1;

    return {
      ...state,
      cards,
      flippedIds: [],
      lockBoard: false,
      matchedPairs,
      status: matchedPairs === state.totalPairs ? 'won' : 'playing',
    };
  }

  const cards = state.cards.map((item) =>
    item.id === firstId || item.id === secondId ? { ...item, revealed: false } : item
  );

  return {
    ...state,
    cards,
    flippedIds: [],
    lockBoard: false,
  };
}

export function hasPendingResolution(state: GameState): boolean {
  return state.lockBoard && state.flippedIds.length === 2;
}

function createCard(id: string, value: string): Card {
  return {
    id,
    value,
    revealed: false,
    matched: false,
  };
}

function shuffle<T>(items: T[], randomFn: () => number): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(randomFn() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}
