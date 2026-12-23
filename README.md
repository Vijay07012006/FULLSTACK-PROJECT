# Full-stack learning projects

A collection of independent coursework and practice projects covering React, Express, MongoDB and CRUD workflows.

## Project map

- `PracticeCRUD/`: Express routes for users and orders, token middleware, MongoDB models.
- `CRUD/`: independent user and staff route practice.
- `BACKEND/`: Express backend and notes, including a MongoDB notes-model exercise.
- `ReactJs/` and `client/`: separate React/Vite exercises and UI prototypes.
- `server/` and `selfPracOfCRUD/`: separate backend practice folders.

Each project has its own package manifest where applicable. Review its scripts before installing or executing it. These are learning exercises, not a single verified production deployment.

## Configuration and safety

Use each subproject's `.env.example` as a template where provided. Set any required local environment variables outside Git, and use fresh, unique credentials for local services. Never reuse historical committed credentials. Run untrusted or experimental code only in a disposable development environment.

The repository runs a checksum-pinned, fully redacted secret scan of current tracked files and newly introduced commits, with ZIP inspection and a separate live environment-file guard. This is a preventive control, not a certification that all historic values have been revoked or all vulnerabilities are absent.
