import assert from 'node:assert/strict';
import { Round, flavors } from '../dist/mate.mjs';

function prepare(game, temperature = game.guest.temp) {
  assert.equal(game.phase, 'mix');
  assert.equal(game.chosen, 0);
  assert.equal(game.secret, false);
  game.select(game.guest.flavor);
  game.pour();
  game.update((temperature - 50) / game.speed);
  game.release();
  assert.equal(game.phase, 'pass');
}

// La partida ilustrada en el README. El primer mate queda a 1 °C del centro.
const home = new Round();
for (const [seat, name, flavor, target, actual, score] of [
  [1, 'Pili', 'Amargo', 70, 71, 150],
  [2, 'Nico', 'Dulce', 75, 75, 310],
  [1, 'Pili', 'Amargo', 70, 70, 480],
  [2, 'Nico', 'Dulce', 75, 75, 660],
  [3, 'Sol', 'Limón', 80, 80, 850]
]) {
  assert.equal(home.turn + 1, seat);
  assert.equal(home.guest.name, name);
  assert.equal(flavors[home.guest.flavor], flavor);
  assert.equal(home.guest.temp, target);
  prepare(home, actual);
  home.give(seat - 1);
  assert.equal(home.score, score);
  home.update(1.4);
}
assert.equal(home.state, 'won');
assert.equal(home.perfect, 5);
assert.equal(home.lives, 3);

// El nombre se oculta únicamente al pasar el mate desde la segunda vuelta
// de El asado, Día del Amigo y Supervivencia.
for (let level = 0; level <= 5; level++) {
  const game = new Round(level, () => 0.5);
  const initialCount = game.count;
  for (let seat = 0; seat < initialCount; seat++) {
    prepare(game);
    assert.equal(game.secret, false);
    game.give(seat);
    game.update(1.4);
  }
  assert.equal(game.lap, 2);
  assert.equal(game.turn, 0);
  prepare(game);
  assert.equal(game.secret, level >= 3);

  // El reloj sigue corriendo cuando el mate ya está listo.
  const previousScore = game.score;
  game.update(game.left);
  game.give(0);
  assert.equal(game.lives, 2);
  assert.equal(game.streak, 0);
  assert.equal(game.score, previousScore);
  game.update(1.4);
  assert.equal(game.turn, 0);
  prepare(game);
  game.give(0);
  assert.equal(game.score, previousScore + 150);
}
console.log('Ronda de 850 puntos, turnos ocultos y reintentos verificados.');
