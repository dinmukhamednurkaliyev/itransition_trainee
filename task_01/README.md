# Task 01 — Longest Common Substring

## Overview

Implement a command-line program that finds the longest common substring shared by all strings provided as arguments.

The task also introduces code golf, where the objective is to minimize the source code size while preserving correctness.

## Definitions

### Substring

A substring is a contiguous sequence of characters within a string. Unlike a subsequence, a substring must contain consecutive characters.

### Longest Common Substring

The longest common substring is a substring of maximum length that occurs in every input string.

### Code Golf

Code golf is a programming challenge in which the objective is to produce the smallest possible source code that satisfies the specified requirements.

## Requirements

### General

- Use JavaScript and Node.js.
- Name the source file `lcs.js`.
- Read input strings from `process.argv`.
- Do not use external packages, imports, file access, or network requests.

### Input

- Support up to 64 input strings.
- Support strings containing up to 256 characters.
- Handle Latin alphanumeric characters.

### Output

- Print a longest common substring shared by all input strings, followed by a newline.
- Print an empty line when no common substring exists or no arguments are provided.
- Do not print additional messages.

### Performance and Code Size

- Complete execution within five seconds per test.
- Minimize the source code size in bytes without compromising correctness.

## Examples

| Command-Line Arguments | Output     |
| ---------------------- | ---------- |
| `HELLO YELLOW`         | `ELLO`     |
| `ABCDE BCDEF CDEFG`    | `CDE`      |
| `ABC XYZ`              | Empty line |
| `HELLO`                | `HELLO`    |
| No arguments           | Empty line |
