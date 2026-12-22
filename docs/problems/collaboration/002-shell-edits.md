# Files changed with shell commands
Status: open
Date: 2026-12-18

## Problem
Claude changed project files with shell commands (a `cat >>` on a test file, a `sed -i` rename) after the user asked for every change to be a normal, visible edit.

## Cause
Habit: a one-line shell command looked quicker than the Edit tool for small, mechanical changes.

## Tried
- A saved preference to use the Edit and Write tools: the slip still happened twice.
- Telling the user each time it happened.

## Rule
Change project files only with the Edit and Write tools. Use the shell to read, search, run and commit, never to write project files.
