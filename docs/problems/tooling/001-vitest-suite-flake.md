# Vitest "failed to find the current suite"
Status: workaround
Date: 2026-12-21

## Problem
Unit test runs fail at random with "Vitest failed to find the current suite", pointing at `tests/helpers/setupTests.ts:6`. The same tests pass when run again. On 2026-12-22 it failed 6 runs in a row.

## Cause
Unknown. It happens in jsdom runs. Running a whole folder hits it less often than running single files.

## Tried
- Running again: passes after 1 to 6 retries.
- Running a whole folder instead of single files: fails less often.

## Rule
When a run fails only with this message, run it again, up to 12 times, before treating it as a real failure. Any other failure counts at once. Report the retries in the results.
