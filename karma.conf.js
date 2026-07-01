require("typescript");

module.exports = function (config) {
  config.set({
    basePath: "",
    frameworks: ["jasmine"],
    plugins: [
      require("karma-jasmine"),
      require("karma-chrome-launcher"),
      require("karma-jasmine-html-reporter"),
      require("karma-coverage"),
      require("karma-sonarqube-reporter"),
    ],
    jasmineHtmlReporter: {
      suppressAll: true, // removes the duplicated traces
    },
    client: {
      jasmine: {
        random: false,
      },
    },
    sonarqubeReporter: {
      basePath: "src/app", // test files folder
      filePattern: "**/*spec.ts", // test files glob pattern
      encoding: "utf-8", // test files encoding
      outputFolder: "reports", // report destination
      legacyMode: false, // report for Sonarqube < 6.2 (disabled)
    },
    coverageReporter: {
      dir: require("path").join(__dirname, "./coverage/tundra-angular"),
      subdir: ".",
      reporters: [{ type: "html" }, { type: "text-summary" }, { type: "lcov" }],
    },
    reporters: ["progress", "kjhtml", "sonarqube"],
    browsers: ["Chrome"],
    restartOnFileChange: true,
  });
};
