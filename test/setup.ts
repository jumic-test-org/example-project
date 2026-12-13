import { afterAll } from 'vitest';
import { CloudAssembly } from 'aws-cdk-lib/cx-api';

// Vitest equivalent of aws-cdk-lib/testhelpers/jest-autoclean:
// remove the temporary cloud assembly directories created during synthesis.
if (!process.env.CDK_NO_CLEAN_TESTS) {
  afterAll(() => CloudAssembly.cleanupTemporaryDirectories());
}
