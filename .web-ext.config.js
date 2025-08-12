/** @type {import('web-ext').Config} */
module.exports = {
  sourceDir: "extension",
  artifactsDir: "web-ext-artifacts",
  ignoreFiles: [
    "node_modules/",
    ".gitignore",
    "README.md"
  ],
  firefox: process.env.FIREFOX_BINARY || "firefox"
};

