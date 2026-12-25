# Task 02 — File Processing and SHA3-256 Hashing

## Overview

Process a collection of 256 binary data files, calculate their cryptographic hashes, sort the hashes according to a mathematical rule, and generate a final hash associated with the participant's registration email.

## Definitions

### Cryptographic Hash

A cryptographic hash is a fixed-length digest produced from input data by a cryptographic hash function.

### SHA3-256

SHA3-256 is a cryptographic hash function that produces a 256-bit digest, commonly represented as a 64-character hexadecimal string.

### Sorting Key

The sorting key of a hexadecimal hash is calculated by converting each hexadecimal digit to its decimal value, adding one to each value, and multiplying the resulting values.

For example, the sorting key of `a0f` is:

```text
(10 + 1) × (0 + 1) × (15 + 1) = 176
```

## Requirements

### Input

- Process exactly 256 `.data` files from the provided collection.
- Read the original binary contents of each file.
- Use the participant's registration email provided as a command-line argument.

### Hash Calculation

- Calculate a SHA3-256 hash for every file.
- Represent each hash as a hexadecimal string.
- Calculate the sorting key of every hash according to the defined rule.
- Preserve the precision of sorting key calculations.

### Sorting and Final Hash

- Sort the hashes in ascending order of their sorting keys.
- Concatenate the sorted hexadecimal hashes without separators.
- Append the lowercase registration email to the concatenated string.
- Calculate the SHA3-256 hash of the combined string.

### Output

- Output the final 64-character hexadecimal SHA3-256 hash.
