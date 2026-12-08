# TicketAPI

TicketAPI is an ASP.NET Core API for managing support tickets, users, teams,
comments, and related workflows. The React client provides a branded landing
page and a shortcut to the API's Swagger documentation.

## Requirements

- .NET 5 SDK
- Node.js and npm

> .NET 5 is out of support. Upgrade the API to a supported .NET release before
> deploying it to production.

## Configure and run the API

The API uses SQLite and a signing key for JWTs. Keep both values out of source
control; the repository ignores local `appsettings.json` files. From the
`API` directory, configure them with .NET user secrets:

```sh
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Data Source=ticketapi.db"
dotnet user-secrets set "TokenKey" "<a private, randomly generated key of at least 64 UTF-8 bytes>"
```

Use a unique, securely generated key in place of the placeholder. Do not reuse
the example value or commit secrets.

From the repository root, start the API:

```sh
dotnet run --project API/API.csproj
```

The API listens at `http://localhost:5000`. In Development, Swagger is at
`http://localhost:5000/swagger`. On startup, the API applies database migrations
and seeds the default company. Create an account through `POST /api/user/register`;
no default administrator account or password is installed.

## Run the client

```sh
cd client-app
npm ci
npm start
```

The client runs at `http://localhost:3000` and links to the local Swagger UI.
For client tests, run `npm test -- --watchAll=false`; for a production bundle,
run `npm run build`.
