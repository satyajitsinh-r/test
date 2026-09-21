# Currinda App

The web application of Currinda built with NextJS and React.

**Table of Contents**

[TOC]

# Getting Started

## Development Requirements

1. NodeJS
2. Currinda API (https://bitbucket.org/currinda/currinda-api)
3. Sentry Token (Monitoring)
4. Eslint (VSCode Extension)
5. Prettier (VSCode Extension)
6. Git Flow (https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow)

## Installation

_Note: It is recommended to install the Currinda API first before proceeding._

1. Clone the project.
2. Copy the `.env.example` and name it as `.env.local`. Fill in the values.
3. Install dependencies. Run `npm install`.
4. Get a Sentry token. https://docs.sentry.io/platforms/javascript/guides/nextjs/
5. Run the app, `npm run dev`.

## Things to note

1. Currinda App is built with NextJS. This app uses a third-party API (Currinda API) for its data instead of its native API.
2. The app uses `next-auth` library for its authentication system. It uses the `CredentialsProvider` to implement the login. It has a custom `authorize` callback that connects and authenticates users to Currinda API. Access Tokens are stored on the session as a `HttpOnly` cookie. Steps below how to access the token.
3. There are error boundaries that wraps every part of a page to handle errors gracefully. See details below.
4. To debug, we need to use our IDE's built-in debuggers. The configuration and steps below.

## Sessions and Token

There are three approaches to access the token, first is the `getSession` of `next-auth`. This method can be called client or server side to return a session. See https://next-auth.js.org/v3/getting-started/client#getsession

    import { getSession } from "next-auth/client"

    export const getServerSideProps = async (context) => {
    const session = await getSession(context);
    ...

The second approach is the `useSession`. This is a hook that can be used on the client-side. See https://next-auth.js.org/v3/getting-started/client.

    import { useSession } from "next-auth/client"

    export default function Component() {
    const [session, loading] = useSession()

Lastly, the `getToken()`, which can only be used on the server-side. Must pass the request `req` which has the token cookie to be able to return the token. See https://next-auth.js.org/v3/tutorials/securing-pages-and-api-routes

    import jwt from "next-auth/jwt"

    const secret = process.env.JWT_SECRET
    export default async (req, res) => {
    const token = await jwt.getToken({ req, secret })

## Branching

Giflow is an alternative Git branching model that involves the use of feature branches and multiple primary branches. When installing, It is recommended the default configurations. https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow

## Development Guides / Conventions

1. If a component is used by many pages/components, make it reusable and put it inside `components/common`. It must have necessary props that can provide flexibility when integrating it to various pages/components.
2. When working with forms, if found reusable, create a component and insert it under `components/forms` directory. The component should not have a `form` tag, it should only have `fields`.
3. Insert error boundaries when necessary. There are three types of error boundaries: `SiteWide`, `ContentWide`, and `ComponentWide`. See other pages for example.
4. Avoid redundancies, check first if a component, function, util or localisation exists before implementing.
5. Avoid pushing a commit with console.logs as much as possible. Debugging guide is provided below.
6. Make use of `constants`, avoid "hard-coding".
7. Be more descriptive on naming variables, functions and components. Use the right casing for each. variables and functions should be `camelCase`. Avoid using `j`, `i` etc.
8. As much as possible, insert comment blocks in each function, variables, component and code-blocks that are hard to understand by the other devs, This would help them if they visited or worked on your code.
9. Always pass props `session` and `context` to the page component. This will provide essential data.

   export const getServerSideProps = async (context) => {
   return {
   props: {
   session,
   context: await getContextProps(context),
   events: response.data.data,
   },
   };

## Debugging

For VSCode, create a file `.vscode/launch.json` and insert the following:

        {
          "version": "0.2.0",
          "configurations": [
            {
              "name": "Next.js: debug server-side",
              "type": "node-terminal",
              "request": "launch",
              "command": "npm run dev"
            },
            {
              "name": "Next.js: debug client-side",
              "type": "pwa-chrome",
              "request": "launch",
              "url": "http://localhost:3000"
            },
            {
              "name": "Next.js: debug full stack",
              "type": "node-terminal",
              "request": "launch",
              "command": "npm run dev",
              "console": "integratedTerminal",
              "serverReadyAction": {
                "pattern": "started server on .+, url: (https?://.+)",
                "uriFormat": "%s",
                "action": "debugWithChrome"
              }
            }
          ]
        }
