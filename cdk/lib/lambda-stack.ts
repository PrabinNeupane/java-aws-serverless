import * as path from 'path';
import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import { Construct } from 'constructs';

export class LambdaStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Fat jar produced by `mvn package` at the repo root (finalName=function).
    const jarPath = path.resolve(__dirname, '..', '..', 'target', 'function.jar');

    const fn = new lambda.Function(this, 'JavaFunction', {
      runtime: lambda.Runtime.JAVA_17,
      architecture: lambda.Architecture.X86_64,
      handler: 'com.example.App::handleRequest',
      code: lambda.Code.fromAsset(jarPath),
      memorySize: 512,
      timeout: cdk.Duration.seconds(30),
      description: 'Java fat-jar Lambda deployed via CDK from GitHub Actions',
    });

    new cdk.CfnOutput(this, 'JavaFunctionName', {
      value: fn.functionName,
      description: 'Name of the deployed Lambda function',
    });
  }
}
