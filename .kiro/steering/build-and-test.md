# Build and Test

## NPM Scripts

| Command                | Description                                                                    |
| ---------------------- | ------------------------------------------------------------------------------ |
| `npm run build`        | Compiles TypeScript to JavaScript (`tsc`) into `dist/`                         |
| `npm run watch`        | Watches for changes and recompiles (`tsc -w`)                                  |
| `npm test`             | Runs Vitest unit tests once (`vitest run`)                                     |
| `npm run test:watch`   | Runs Vitest in watch mode                                                      |
| `npm run typecheck`    | Type-checks without emitting (`tsc --noEmit`)                                  |
| `npm run lint`         | Runs ESLint on the entire project                                              |
| `npm run lint:fix`     | Runs ESLint with auto-fix                                                      |
| `npm run format`       | Formats all files with Prettier                                                |
| `npm run format-check` | Checks formatting without modifying files                                      |
| `npm run cdk-nag`      | Synthesizes all stacks and runs cdk-nag security checks (`npx cdk synth '**'`) |

## Running Tests

Tests use Vitest, which runs TypeScript directly (no separate transform):

```bash
# Run all tests
npm test

# Run a specific test file
npx vitest run test/example-project.test.ts

# Run tests matching a pattern
npx vitest run my-stack
```

Test configuration (`vitest.config.mts`):

- Test file pattern: `test/**/*.test.ts`
- Environment: `node`
- Setup: `test/setup.ts` (removes temporary CDK synthesis directories after the run; set `CDK_NO_CLEAN_TESTS=1` to keep them)

## Writing Tests

Tests use CDK assertions library:

Vitest globals are disabled, so import `test`, `expect` etc. from `vitest`:

```typescript
import { test } from 'vitest';
import * as cdk from 'aws-cdk-lib/core';
import { Template } from 'aws-cdk-lib/assertions';
import { MyStack } from '../lib/my-stack';

test('My resource is created', () => {
  const app = new cdk.App();
  const stack = new MyStack(app, 'TestStack');
  const template = Template.fromStack(stack);

  template.hasResourceProperties('AWS::SQS::Queue', {
    VisibilityTimeout: 300,
  });
});
```

## CI Checks (build.yml)

The CI pipeline runs on every pull request and merge group event:

1. **Prettier check** - `npm run format-check`
2. **ESLint check** - `npm run lint`
3. **TypeScript check** - `npm run typecheck`
4. **Unit tests** - `npm test`
5. **cdk-nag check** - `npm run cdk-nag`

All five checks must pass before a PR can be merged.

## Validating Changes Before Submitting a PR

Run these commands locally in order:

```bash
npm run format-check   # Verify formatting (or npm run format to auto-fix)
npm run lint           # Check for lint errors (or npm run lint:fix to auto-fix)
npm run typecheck      # Verify types compile
npm test              # Run unit tests
npm run cdk-nag       # Validate CDK security best practices
```

If formatting fails, fix it with:

```bash
npm run format
```

If lint fails, try auto-fixing:

```bash
npm run lint:fix
```

## Formatting All Files Before Committing

Always run `npm run format` before committing to auto-format all files, including generated
metadata files (such as those in `.agents/`). Every file in the repository must pass
`npm run format-check` in CI, so ensure formatting is applied to all tracked files.
