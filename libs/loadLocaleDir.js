const fs = require('node:fs');
const path = require('node:path');

const loadLocaleMessages = dir => {
  const messages = {};
  fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
    if (!entry.isFile() || !entry.name.endsWith('.js') || entry.name === 'index.js') {
      return;
    }
    messages[entry.name.slice(0, -3)] = require(path.join(dir, entry.name));
  });
  return messages;
};

const loadLocaleDir = dir => {
  const locale = loadLocaleMessages(dir);
  fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
    if (entry.isDirectory()) {
      locale[entry.name] = loadLocaleMessages(path.join(dir, entry.name));
    }
  });
  return locale;
};

module.exports = loadLocaleDir;
