import './style.css';
import { createGameState, hasPendingResolution, revealCard, resolveTurn, type GameState } from './game/engine';

const CARD_SET = ['🐶', '🐱', '🦊', '🐸', '🐵', '🐼', '🐯', '🦁'];
const TURN_DELAY_MS = 900;

const appElement = document.querySelector<HTMLDivElement>('#app');

if (!appElement) {
  throw new Error('No se encontro el contenedor principal de la aplicacion.');
}

const rootElement = appElement;

let gameState = createGameState(CARD_SET);
let turnTimeoutId: number | undefined;

render(gameState);

function render(state: GameState): void {
  rootElement.innerHTML = `
    <main class="shell">
      <section class="hero">
        <div class="hero__copy">
          <p class="eyebrow">IA Lab</p>
          <h1>Memory Game</h1>
          <p class="hero__text">
            Primera version jugable del laboratorio. Encuentra todas las parejas sin
            romper las reglas del turno.
          </p>
        </div>
        <button class="restart-button" data-action="restart" type="button">
          Reiniciar partida
        </button>
      </section>

      <section class="status-panel" aria-label="Estado del juego">
        <article>
          <span class="status-label">Movimientos</span>
          <strong>${state.moves}</strong>
        </article>
        <article>
          <span class="status-label">Parejas</span>
          <strong>${state.matchedPairs} / ${state.totalPairs}</strong>
        </article>
        <article>
          <span class="status-label">Estado</span>
          <strong>${getStatusMessage(state)}</strong>
        </article>
      </section>

      <section class="board" aria-label="Tablero de cartas">
        ${state.cards
          .map(
            (card) => `
              <button
                class="card ${card.revealed || card.matched ? 'card--revealed' : ''}"
                type="button"
                data-card-id="${card.id}"
                aria-label="${card.revealed || card.matched ? `Carta ${card.value}` : 'Carta oculta'}"
                ${state.lockBoard || card.matched ? 'disabled' : ''}
              >
                <span class="card__face card__face--front">${card.value}</span>
                <span class="card__face card__face--back">?</span>
              </button>
            `
          )
          .join('')}
      </section>
    </main>
  `;

  bindEvents();
}

function bindEvents(): void {
  const restartButton = document.querySelector<HTMLButtonElement>('[data-action="restart"]');
  restartButton?.addEventListener('click', resetGame);

  const cardButtons = document.querySelectorAll<HTMLButtonElement>('[data-card-id]');
  cardButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const cardId = button.dataset.cardId;

      if (!cardId) {
        return;
      }

      handleCardSelection(cardId);
    });
  });
}

function handleCardSelection(cardId: string): void {
  const previousState = gameState;
  const nextState = revealCard(gameState, cardId);

  gameState = nextState;
  render(gameState);

  if (!hasPendingResolution(nextState) || previousState === nextState) {
    return;
  }

  turnTimeoutId = window.setTimeout(() => {
    gameState = resolveTurn(gameState);
    render(gameState);
  }, TURN_DELAY_MS);
}

function resetGame(): void {
  if (turnTimeoutId !== undefined) {
    window.clearTimeout(turnTimeoutId);
  }

  gameState = createGameState(CARD_SET);
  render(gameState);
}

function getStatusMessage(state: GameState): string {
  if (state.status === 'won') {
    return 'Ganaste';
  }

  if (state.lockBoard) {
    return 'Evaluando turno';
  }

  return 'En juego';
}
