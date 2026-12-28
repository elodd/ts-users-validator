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
