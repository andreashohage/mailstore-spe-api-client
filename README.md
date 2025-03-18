# @quantumdream/mailstore-spe-api-client

This module exposes a MailStore Service Provider Edition API Client

## Disclaimer

This is an unofficial library provided by an individual, the author is not affiliated with MailStore

## Prerequisites

You need to provide a username and authentication token from a user with necessary access rights, details on how to set this up can be found in the official MailStore SPE API documentation and is out of scope for this repository.

## Official API Documentation

[MailStore SPE API Documentation](https://help.mailstore.com/en/spe/Management_API_-_Function_Reference)

## Usage

```js
const client = new MailStoreSPEApiClient("<API_BASE_URL>", "<USERNAME>", "<AUTHENTICATION_TOKEN>"); // Replace <> values with your MailStore SPE Api values

const { result } = await client.findInstances("*"); // Lists all instances, explore types to find query params and more
```

## License

[License](./LICENSE)
