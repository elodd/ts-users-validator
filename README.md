# TS User Validator

[![ci](https://github.com/elodd/ts-sample/actions/workflows/ci.yml/badge.svg)](https://github.com/elodd/ts-sample/actions/workflows/ci.yml)

A small TypeScript CLI that reads a JSON file of users, validates every record with type guards, and prints a per-role summary. Built as a sample of strict TypeScript with runtime validation.

## Requirements

- Node.js 22 or newer
- npm

## Setup

    npm install

## Run

    npm start -- examples/users.json

Or build and run the compiled output:

    npm run build
    node dist/cli.js users.json

## Test

    npm test

## Structure

    src/user.ts     User type, type guards (isRole, isUser), parseUsers
    src/cli.ts      Command-line entry point
    test/           Tests using the built-in node:test runner
    tsconfig.json   strict mode, NodeNext modules

## Applying AI

This project doesn't call a model yet. The sketch below shows where one would fit.

- **Producing the input file:** a model converts messy text, such as a spreadsheet export or a list of contacts, into the JSON array this CLI reads. The validator then rejects any record that doesn't match `User`, so bad model output stops at the file boundary.
- **Classifying roles:** a model suggests a `role` for each user from a short description. The suggestion is a proposal; it counts as valid only if `isRole` accepts it.
- **Summarizing the report:** a model writes a plain-language summary of the per-role counts. Its output is display text only, so no guard is needed, but the counts themselves come from the validated data, not from the model.

The rule across all three: the type guard is the gate between model output and your data. TypeScript types describe what the model should return, and the runtime check confirms it did.
