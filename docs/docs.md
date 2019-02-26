# API Documentation

## Compression

The server uses GZIP compression when sending and receiving data.

## Authentication

Authenitcation is implemented using an authentication cookie with the key `authToken`. The authentication cookie's value is a JWT token containing the User ID of the authenticated user.

TODO: Implement something to prevent XSRF attacks.

## Requests

The server exposes a single graphql endpoint at `/graphql`.

### Request Middleware

All requests are piped through the following middleware:

#### Request ID Middleware

Adds a property `reqId` to the request object. This is a UUID (v4) used to track requests through the server and is used when logging request related events. Value is randomly generated with each request.

#### Authentication Middleware

Adds a property `userId` to the request object. This is a UUID (v4) representing the user making the request and is used to authenticate the user as required. Value is retrieved by decrypting the authentication cookie.

## Responses

## Queries

## Mutations

## Data Structure
