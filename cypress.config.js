const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
   reporter: "cypress-mochawesome-reporter",

     reporterOptions: {
    charts: true,
    reportPageTitle: "Cypress Test Report",
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },

  e2e: {
    baseUrl: "https://www.saucedemo.com/",
    setupNodeEvents(on, config) {
      // implement node event listeners here

       require("cypress-mochawesome-reporter/plugin")(on);

      return config;
    },
    specPattern: "cypress/e2e/**/*.{cy,spec}.{js,jsx,ts,tsx}",
  },
});
