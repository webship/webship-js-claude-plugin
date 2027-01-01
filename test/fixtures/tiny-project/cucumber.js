// A tiny webship-js-shaped project for the tests: its steps need no browser.
module.exports = {
  default: {
    timeout: 30000,
    require: ['tests/step-definitions/**/*.js'],
    paths: ['tests/features/**/*.feature'],
    format: ['progress', 'json:tests/reports/cucumber_report.json'],
    worldParameters: {
      launchUrl: process.env.LAUNCH_URL || 'http://localhost:8080',
      minWaitTime: {
        page: 3000,
      },
      screenshot: {
        dir: './tests/screenshots',
        failedPrefix: 'failed_',
      },
    },
  },
};
