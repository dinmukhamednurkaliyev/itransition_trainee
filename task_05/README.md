# Task 05 — User Management

## Overview

Develop a publicly accessible web application for user registration, authentication, email confirmation, and centralized user management.

All authenticated, non-blocked users have equal permissions to manage user accounts, including their own accounts. The application must guarantee email uniqueness at the database level and provide clear feedback for successful operations and expected or unexpected failures.

## Definitions

### Authentication

Authentication establishes a user's identity and grants access to protected application functionality. Authentication alone does not guarantee continued access: the user's existence and blocking status must be checked on every protected request.

### User Status

| Status     | Description                                               |
| ---------- | --------------------------------------------------------- |
| Unverified | Registered, but the email address has not been confirmed. |
| Active     | The email address has been confirmed.                     |
| Blocked    | Access to the application is prohibited.                  |

Both unverified and active users may sign in and manage accounts. A blocked user cannot sign in or continue using protected functionality.

### Primary Key

A primary key uniquely identifies a database record. Each user must have a primary key independent of the email address so that relationships to the user remain valid if the email address changes.

### Unique Index

A unique index enforces uniqueness of indexed values in the database and supports efficient lookups by those values.

The database must enforce email uniqueness independently of the number of concurrent requests, application instances, or other sources writing to the database.

### Race Condition

A race condition occurs when the result of an operation depends on the timing of concurrent operations.

Checking whether an email address exists before inserting a user does not guarantee uniqueness: another operation may insert the same address between the check and the insertion.

The application must attempt the insertion directly and handle a unique index violation returned by the database.

## Requirements

### General

- Implement a working, deployed web application accessible remotely.
- Provide registration, login, email confirmation, user management, and logout functionality.
- Use a CSS framework.
- Support desktop and mobile layouts and standard web browsers.
- Provide a professional, consistent, business-oriented interface.

### Registration

- Allow users to register with a name, email address, and password.
- Accept any non-empty password, including a single character.
- Create the account immediately with the unverified status.
- Display a registration success message without waiting for email delivery.
- Send the confirmation email asynchronously.
- Allow deleted users to register again with the same email address.

### Email Confirmation

- Send a confirmation email containing a confirmation link.
- Change an unverified user's status to active upon successful confirmation.
- Preserve the blocked status if a blocked user follows the confirmation link.
- Allow unverified users to sign in and use all user management functionality.

### Authentication and Access Control

- Allow unauthenticated users to access only the registration and login forms, with the email confirmation flow available through its link.
- Deny login to blocked users.
- Restrict user management to authenticated, non-blocked users.
- Check the current user's existence and blocking status on the server before every protected request.
- Redirect users to the login page when their account has been blocked or deleted and they attempt a subsequent protected request.
- Allow users to log out.

### User Management

- Display a table containing at least the following columns:
  - Selection checkbox.
  - Name.
  - Email address.
  - Last login time, last activity time, or both.
  - User status.
- Display the records in a stable, meaningful sorted order, for example by last login time.
- Preserve the email verification state when blocking or unblocking users. An unverified user
  remains unverified after unblocking; a verified user returns to active status.
- Change the last login time only after successful authentication, never when blocking,
  unblocking, or otherwise editing an account.
- Support multiple selection using individual row checkboxes.
- Place an unlabeled select-all/deselect-all checkbox in the table header.
- Allow selection of all users, including the currently authenticated user.
- Provide a persistent toolbar above the table with the following actions:
  - Block (text button).
  - Unblock (icon button).
  - Delete (icon button).
  - Delete unverified (icon button).
- Allow toolbar actions to be enabled or disabled as appropriate without hiding the toolbar.
- Allow every authenticated, non-blocked user to block or delete any user, including themselves.
- Update the table to reflect the results of user management operations.
- Physically delete user records instead of marking them as deleted.
- Automatically redirect the current user to the login page after blocking or deleting their own account, including through a bulk operation.

### Data Integrity

- Create a unique index on the users' email addresses in the database.
- Use a separate primary key unrelated to the email address.
- Guarantee email uniqueness at the storage level, including during concurrent writes.
- Do not perform a preliminary email existence check to determine whether registration may proceed.
- Handle the corresponding database uniqueness violation and return an appropriate response to the application.
- Display a meaningful informational message when an email address is already registered.
- Validate user input on the server independently of client-side validation.

### Interface and Feedback

- Use a conventional table layout with properly aligned cells and a separate toolbar.
- Do not place action buttons in individual data rows.
- Provide tooltips for icon-only actions.
- Provide meaningful validation, informational, success, and failure messages.
- Explain why access is denied or why a user is redirected to another page.
- Support direct navigation and browser refresh on public application routes, including `/register`.
  Configure the deployed host to serve the application for client-side routes without masking API errors.
- Distinguish expected business conflicts from unexpected internal failures and connection problems.
- Do not expose raw database errors directly to users.
- Do not use decorative wallpapers under the table, animations, or native browser alerts.

### Optional Functionality

- Registration time.
- Additional activity information.
- Activity sparklines, provided they represent actual activity data rather than static images.
  Omit them when activity data is not collected and processed.

## Deployment requirements

- Configure the database connection through environment variables supplied by the hosting provider.
  Do not assume that the production database is available on localhost.
- Configure browser origins, API routing, and session cookies for the deployed environment.
- Use a supported email delivery mechanism, preferably an HTTP-based provider API when SMTP
  connections are restricted by the host.
- Verify registration, email delivery, direct navigation, and protected operations on the deployed
  application, not only in the local development environment.

## Submission checklist

Send the following to `p.lebedev@itransition.com` before the project start date:

- Full name.
- Link to the public source repository.
- Link to the deployed application.
- Link to a publicly accessible recorded demonstration.

The demonstration must show:

1. Registration and email confirmation.
2. Login.
3. Selection of a user other than the current user.
4. Blocking that user and the updated status in the table.
5. Unblocking that user and restoration of the previous verification state.
6. Selection of all users, including the current user.
7. Blocking all selected users and automatic redirection to the login page.
8. The unique email index in the actual database, such as its entry in a database client's index list.
9. The registration error handler for the corresponding database uniqueness violation and the
   appropriate user-facing duplicate-email message.

A schema declaration or migration file alone does not demonstrate that the index exists in the
running database. Verify the deployed database and demonstrate the duplicate registration conflict.
Do not replace the unique index with an application-level email existence check.

## Development workflow

Use Mise from the `task_05` directory. The project uses npm, Node.js, and PostgreSQL.

| Command                                | Purpose                                              |
| -------------------------------------- | ---------------------------------------------------- |
| `mise run dependencies:install`        | Install project dependencies                         |
| `mise run dependencies:install-locked` | Install dependencies from the existing lockfile      |
| `mise run database:start`              | Start the local PostgreSQL server                    |
| `mise run development`                 | Start the client and server together                 |
| `mise run client:develop`              | Start only the client in development mode            |
| `mise run server:develop`              | Start only the server in development mode            |
| `mise run server:start`                | Start the server without automatic restarts          |
| `mise run build`                       | Check types and build the production client          |
| `mise run preview`                     | Build and preview the client with the server         |
| `mise run quality`                     | Apply automatic fixes, then verify the project       |
| `mise run quality:apply`               | Apply lint fixes and formatting                      |
| `mise run quality:verify`              | Verify formatting, lint, types, and the client build |

PostgreSQL has an independent lifecycle. Initialize it once and apply migrations explicitly.
Run `mise tasks ls` to discover available operations and `mise tasks ls --hidden` to include
internal build and preview tasks. Previous task names remain aliases for compatibility.

## Engineering conventions

- Apply high cohesion, low coupling, separation of concerns, encapsulation, composition, and a
  single source of truth. Prefer KISS, DRY, and YAGNI over speculative abstractions.
- Organize code by responsibility and reason for change. Keep operation-specific types,
  validation, and private helpers together; extract shared mechanisms only when justified.
  Create a separate file only for a distinct responsibility, lifecycle, architectural boundary,
  or genuine reuse. Avoid both unnecessary technical wrapper files and unrelated code in one module.
- Use full, precise English identifiers and consistent file naming. Preserve established
  external contracts and standard technical abbreviations.
- Use exactly two meaningful English words in sentence case for section headings in
  handwritten source and configuration files, with consistent equals-sign separators.
  Avoid empty or redundant sections and do not add comments to generated files or strict JSON.
  Use JSDoc or TSDoc for significant public contracts, focusing on behavior and constraints.
- Write concise English comments that explain intent, invariants, and non-obvious constraints.
- Group Mise tasks by operation rather than implementation technology. Prefer shared
  workflows and use architectural scopes such as client or server for specialized tasks.
  Use `object:action` or `object:scope:action` for specialized tasks; keep common workflows
  concise. Compose tasks instead of duplicating commands; run fixes before verification.
  Verification must not modify source files or dependency lockfiles. Keep specialized tasks in the
  same operational section as their aggregate task. Hide internal tasks where appropriate, and
  retain existing command aliases for compatibility.
- Keep changes small and coherent. Verify behavior, formatting, types, lint, and build
  before committing with Conventional Commits.
- During guided development, explain the problem, its cause, the chosen approach, exact file paths,
  code changes, syntax, data flow, and expected verification results in small coherent steps.
  At the end of each stage, provide the final changed handwritten files or an exact diff for large
  files. When implementation is delegated, perform the authorized changes and explain them without
  requiring the developer to repeat the work.
- Distinguish verified results from untested assumptions. Never report a successful build, test,
  database migration, or deployment without evidence. Keep unrelated repository automation and
  other assignments outside the scope of Task 05 changes.
