// This file sets a custom webpack configuration to use your Next.js app

// with Sentry.

// https://nextjs.org/docs/api-reference/next.config.js/introduction

// https://docs.sentry.io/platforms/javascript/guides/nextjs/

const { withSentryConfig } = require("@sentry/nextjs");

const moduleExports = {
  images: {
    domains: ["currinda-v2.s3.ap-southeast-2.amazonaws.com"],
  },

  i18n: {
    /** 

     * These are all the locales you want to support in 

     * your application. 

     */

    locales: ["en-au"],

    /** 

     * This is the default locale you want to be used when visiting 

     * a non-locale prefixed path e.g. `/hello` 

     */

    defaultLocale: "en-au",

    /** 

     * Will no longer automatically redirect based on the 

     * user's preferred locale. 

     */

    localeDetection: false,
  },

  env: {
    LOCAL_TENANT: process.env.LOCAL_TENANT,

    DEFAULT_LOCALE: process.env.DEFAULT_LOCALE,

    DEFAULT_TIMEZONE: process.env.DEFAULT_TIMEZONE,

    TOKEN_NAME: process.env.TOKEN_NAME,

    TOKEN_TAKE_OVER_NAME: process.env.TOKEN_TAKE_OVER_NAME,

    JWT_SECRET: process.env.JWT_SECRET,

    JWT_REFRESH_TIME: process.env.JWT_REFRESH_TIME,

    APP_URL: process.env.APP_URL,

    API_URL: process.env.API_URL,

    MIX_GOOGLE_MAP_API: process.env.MIX_GOOGLE_MAP_API,

    PUSHER_APP_ID: process.env.PUSHER_APP_ID,

    PUSHER_APP_KEY: process.env.PUSHER_APP_KEY,

    PUSHER_APP_SECRET: process.env.PUSHER_APP_SECRET,

    PUSHER_APP_CLUSTER: process.env.PUSHER_APP_CLUSTER,

    INTERCOM_APP_ID: process.env.INTERCOM_APP_ID,

    INTERCOM_SECRET_KEY: process.env.INTERCOM_SECRET_KEY,
  },

  experimental: {
    images: {
      remotePatterns: [
        {
          protocol: "https",

          hostname: "**.amazonaws.com",
        },
      ],
    },
  },

  redirects: async () => [
    {
      source: "/",

      destination: "/login",

      permanent: true,
    },
  ],

  eslint: {
    // Warning: This allows production builds to successfully complete even if

    // your project has ESLint errors.

    ignoreDuringBuilds: true,
  },
};

const SentryWebpackPluginOptions = {
  // Additional config options for the Sentry Webpack plugin. Keep in mind that

  // the following options are set automatically, and overriding them is not

  // recommended:

  //   release, url, org, project, authToken, configFile, stripPrefix,

  //   urlPrefix, include, ignore

  silent: true, // Suppresses all logs

  // For all available options, see:

  // https://github.com/getsentry/sentry-webpack-plugin#options.
};

// Make sure adding Sentry options is the last code to run before exporting, to

// ensure that your source maps include changes from all other Webpack plugins

module.exports = withSentryConfig(moduleExports, SentryWebpackPluginOptions);
