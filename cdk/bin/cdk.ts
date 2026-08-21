#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { LambdaStack } from '../lib/lambda-stack';

const app = new cdk.App();

new LambdaStack(app, 'JavaLambdaStack', {
  env: {
    // Populated automatically by `cdk deploy` from your AWS credentials.
    // For credential-free synthesis (CI validation), set these env vars manually.
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION ?? 'us-east-1',
  },
});

app.synth();
