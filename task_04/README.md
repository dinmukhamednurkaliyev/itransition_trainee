# Task 04 — Configurable Rock Paper Scissors

## Overview

Develop a single-player web game based on Rock Paper Scissors with configurable moves, nontransitive game rules, and cryptographically verifiable fairness.

The application allows players to customize the available moves, play against the computer, and verify that the computer did not change its move after the player's selection.

## Definitions

### Rock Paper Scissors

Rock Paper Scissors is a game in which two participants independently select one of three moves. Each move defeats one of the remaining moves and loses against the other. Identical moves result in a draw.

### Nontransitive Relation

A nontransitive relation is a relation in which one element defeating another does not necessarily imply that it defeats a third element.

For example:

```text
Rock defeats Scissors.
Scissors defeats Paper.
Paper defeats Rock.
```

This cyclic relationship has no universally dominant move.

### HMAC

A hash-based message authentication code (HMAC) combines a secret key with a cryptographic hash function to produce an authentication code.

In this game, HMAC allows the computer to commit to its move before the player makes a selection.

### Commit and Reveal

Commit and reveal is a mechanism in which a participant publishes a commitment to a hidden value and subsequently reveals the original value and the information needed to verify the commitment.

## Requirements

### General

- Implement a single-player web application.
- Make the application accessible without registration or authentication.
- Provide an interface appropriate for a game.
- Open the application with the default Rock, Paper, and Scissors configuration.

### Game Configuration

- Provide a separate settings view or dialog.
- Allow players to change the number of moves.
- Support any odd number of moves greater than or equal to three.
- Allow players to customize move names.
- Generate meaningful random names for newly added moves.
- Allow players to reorder moves using drag and drop.
- Determine winning relationships based on move order.
- Preserve nontransitive game rules for every valid configuration.

### Gameplay

- Allow the player to select a move.
- Reveal the computer's move after the player's selection.
- Display the round result.
- Support win, loss, and draw outcomes.
- Allow the player to verify the computer's original move.

### Fairness

- Use HMAC to commit to the computer's move before the player makes a selection.
- Reveal the computer's move and secret key after the player makes a selection.
- Make the verification mechanism accessible to the player.

### Optional Functionality

Provide an optional AI help assistant that answers questions about the game in natural language.

Example questions:

- What move wins against Osiris?
- Does Paper beat Rock?
- What is the best possible strategy?

If implemented, the help assistant must be included in the same application rather than submitted separately.

### Out of Scope

The assignment does not require:

- User registration or authentication.
- Game statistics.
- Persistent game state.

## Game Rules

The default configuration contains three moves:

| Move     | Defeats  | Loses To |
| -------- | -------- | -------- |
| Rock     | Scissors | Paper    |
| Paper    | Rock     | Scissors |
| Scissors | Paper    | Rock     |

The generalized rule applies to an ordered collection containing any odd number of moves greater than or equal to three.

Each move defeats half of the remaining moves and loses against the other half. Selecting identical moves results in a draw.

## Fairness Verification

The game follows a commit-and-reveal procedure:

1. The computer selects a move and generates a secret key.
2. The computer calculates an HMAC of its move.
3. The commitment is presented to the player.
4. The player selects a move.
5. The computer reveals its original move and secret key.
6. The round result is calculated.
7. The player can independently verify the commitment.

The commitment prevents undetected changes to the computer's committed move. HMAC verification alone does not establish that moves are selected with a uniform probability distribution.

## Submission

Include a recorded video demonstrating the application.

### Video Demonstration

The video should demonstrate the core functionality:

- Playing with the default Rock, Paper, and Scissors configuration.
- Configuring a different valid odd number of moves.
- Generating and customizing move names.
- Reordering moves and applying the updated game rules.
- Completing rounds and displaying their results.
- Viewing the HMAC commitment before selecting a move.
- Revealing the computer's move and secret key and verifying the commitment after a round.
