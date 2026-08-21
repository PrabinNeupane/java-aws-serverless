package com.example;

import com.amazonaws.services.lambda.runtime.Context;
import com.amazonaws.services.lambda.runtime.RequestHandler;

/**
 * Entry point for AWS Lambda.
 * Handler (as configured in CDK): com.example.App::handleRequest
 */
public class App implements RequestHandler<String, String> {

    @Override
    public String handleRequest(String input, Context context) {
        context.getLogger().log("Received input: " + input);
        return "Hello from Java on AWS Lambda! Input: " + input;
    }
}
