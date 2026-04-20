# Flow

## User Flow

```
[ConfigPage] ---- URL del backend ----> [StartScreen]
                                               |
                                    nickname ingreso
                                               |
                                               v
                                         [LobbyPage]
                                         /           \
                              Auto-asigna          [Entrenador 2]
                              3 Pokemones              |
                                     |                 |
                              Click "Listo"  <--------+
                                     |
                              Ambos listos
                                     |
                                     v
                               [BattlePage]
                                     |
                    +----------------+----------------+
                    |                |                |
               Turno mas        Atacar         HP llega
               rapido            btn            a 0
                    |                |                |
                    +----------------+----------------+
                                      |
                              Pokemon derrotado
                              -> siguiente auto
                                      |
                              Sin Pokemon = winner
                                      |
                                      v
                              Victory Box
                              "Jugar otra vez"
```

## Socket Sequence

```
CLIENT                           SERVER
   |                                |
   |---- join_lobby -------------->|
   |<---- lobby_status ------------|
   |---- assign_pokemon ---------->|
   |<---- lobby_status ------------|
   |---- ready ------------------->|
   |<---- lobby_status ------------|
   |      (espera rival)
   |<---- lobby_status ------------|
   |<---- battle_start ------------|
   |---- attack ------------------>|
   |<---- turn_result -------------|
   |<---- pokemon_defeated --------|
   |<---- pokemon_entered ---------|
   |     (repite hasta winner)
   |<---- battle_end --------------|
```

## Battle Rules

- First turn: highest Speed stat wins
- Damage: attacker.attack - defender.defense (min 1)
- Defeated Pokemon: next in team enters automatically
- Battle ends: when one player has no Pokemon left

## State Transitions

### Lobby States

```
waiting -> ready -> battling -> finished
   ^                        |
   |------------------------| (reset)
```

### Player States

1. Join lobby -> idle (waiting for pokemon assignment)
2. Assign pokemon -> pokemon assigned (team populated)
3. Click ready -> ready (waiting for opponent)
4. Both ready -> battling (battle begins)

## Page Transitions

```
/config -> /start -> /lobby/:id -> /battle/:id
```
