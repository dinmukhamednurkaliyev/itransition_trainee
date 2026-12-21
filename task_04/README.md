# Task 04 — Configurable Rock Paper Scissors

## Overview

Develop a single-player web game based on Rock Paper Scissors with configurable moves, nontransitive game rules, and cryptographically verifiable fairness.

The application allows players to customize the available moves and play against the computer.

## Definitions

### Rock Paper Scissors

Rock Paper Scissors is a game in which two participants independently select one of three moves.

- Rock defeats Scissors.
- Paper defeats Rock.
- Scissors defeats Paper.
- Identical moves result in a draw.

### Nontransitive Relation

A nontransitive relation is a relation in which one element defeating another does not necessarily imply that it defeats a third element.

For example:

```text
Rock defeats Scissors.
Scissors defeats Paper.
Paper defeats Rock.
```

This relationship creates a cyclic system without a universally dominant move.

### HMAC

Hash-based Message Authentication Code (HMAC) is a cryptographic mechanism that combines a secret key with a hash function.

In this application, HMAC is intended to allow the computer to commit to its move before the player makes a selection.

## Requirements

### General

- Implement a single-player web application.
- Make the application accessible without registration or authentication.
- Use a CSS framework.
- Design the interface to resemble a game.
- Open the application with the default Rock, Paper, and Scissors configuration.

### Game Configuration

- Provide a separate settings view or dialog.
- Allow players to change the number of moves.
- Support any odd number of moves greater than or equal to three.
- Allow players to customize move names.
- Generate meaningful random names for newly added moves.
- Allow players to reorder moves using drag and drop.
- Determine winning relationships based on move order.
- Preserve nontransitive game rules.

### Gameplay

- Allow the player to select a move.
- Reveal the computer's move after the player's selection.
- Display the round result.
- Support win, loss, and draw outcomes.
- Allow the player to verify that the computer has not changed its move after the player made a selection.

### Fairness

- Use HMAC to provide verifiable computer move commitment.
- Make the verification mechanism accessible to the player.

### Optional Help Assistant

Implement a help assistant that answers questions about the game in natural language.

Example questions:

- What move wins against Osiris?
- Does Paper beat Rock?
- What is the best possible strategy?

If implemented, the help assistant must be included in the same application rather than submitted separately.

### Out of Scope

The assignment does not require:

- User registration.
- User authentication.
- Game statistics.
- Persistent game state.

## Game Rules

The default configuration contains three moves:

| Move     | Defeats  | Loses To |
| -------- | -------- | -------- |
| Rock     | Scissors | Paper    |
| Paper    | Rock     | Scissors |
| Scissors | Paper    | Rock     |

The planned generalized rule uses an ordered collection containing an odd number of moves.

Each move defeats half of the remaining moves and loses against the other half.

Selecting identical moves results in a draw.

## Fairness Verification

The planned verification mechanism follows a commit-and-reveal approach:

1. The computer selects a move and generates a secret key.
2. The computer calculates an HMAC of its move.
3. The commitment is presented to the player.
4. The player selects a move.
5. The computer reveals its original move and secret key.
6. The round result is calculated.
7. The player can independently verify the commitment.

The commitment is intended to prevent undetected changes to the computer's selected move.

HMAC verification alone does not prove that moves are selected with a uniform probability distribution.

## Deployment

The application runs as a single Bun web service in production. Bun serves the
Vite client build from `dist/` and handles the round API on the same origin.

To run production locally:

```sh
mise run dependencies:verify
mise run production
```

Open http://localhost:3000.

The repository-root [render.yaml](../render.yaml) defines a free Render web
service for `task_04`. To deploy, sign in to the
[Render Dashboard](https://dashboard.render.com/), create a Blueprint, connect
this repository on the `main` branch, and approve the free web service.

Render installs the locked dependencies, checks TypeScript types, builds the
client, and starts Bun using the assigned port. The health check endpoint is
`/api/health`. Use the public HTTPS address assigned by Render to play the game
and verify HMAC in the browser.

Unfinished rounds are stored in memory and expire after five minutes. A server
restart discards unfinished rounds; use a single server instance. Free Render
services can spin down after inactivity, so the first request may be slower.
