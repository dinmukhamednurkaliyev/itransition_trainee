# Task 03 — Least Common Multiple HTTP API

## Overview

Implement a publicly accessible HTTP service that calculates the least common multiple of two positive natural numbers.

The service receives numbers through HTTP query parameters and returns the calculation result as plain text.

## Definitions

### Greatest Common Divisor

The greatest common divisor (GCD) of two positive integers is the largest positive integer that divides both numbers without a remainder.

### Least Common Multiple

The least common multiple (LCM) of two positive integers is the smallest positive integer divisible by both numbers.

The relationship between GCD and LCM is:

```text
LCM(a, b) = a × b / GCD(a, b)
```

For example:

```text
GCD(12, 18) = 6
LCM(12, 18) = 36
```

## Requirements

### General

- Implement an HTTP service accessible over the Internet.
- Accept requests using the HTTP GET method.
- Use a URL path derived from the participant's registration email.

### Input

- Receive two positive natural numbers through the `x` and `y` query parameters.

### Calculation and Output

- Calculate the least common multiple of the supplied numbers.
- Return the result as plain text.

## API Reference

### Endpoint

```text
GET /<registration-email-path>?x=<number>&y=<number>
```

The endpoint path is derived from the registration email by replacing non-alphanumeric characters with underscores.

For example, `user@example.com` corresponds to `/user_example_com`.

### Query Parameters

| Parameter | Type             | Description   |
| --------- | ---------------- | ------------- |
| `x`       | Positive integer | First number  |
| `y`       | Positive integer | Second number |

### Examples

| Query Parameters | Response |
| ---------------- | -------- |
| `x=12&y=18`      | `36`     |
| `x=7&y=13`       | `91`     |
| `x=5&y=5`        | `5`      |
| `x=1&y=25`       | `25`     |

### Error Handling

The service returns:

- `NaN` for invalid numerical input.
- HTTP 404 for unknown endpoints.
- HTTP 405 for unsupported HTTP methods.
