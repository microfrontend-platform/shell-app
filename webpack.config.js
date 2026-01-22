const {
  shareAll,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  remotes: {
    products: 'http://localhost:4201/remoteEntry.js',
    users: 'http://localhost:4202/remoteEntry.js',
    orders: 'http://localhost:4203/remoteEntry.js',
    test: 'http://localhost:4204/remoteEntry.js',
  },
  shared: {
    '@angular/core': { singleton: true, strictVersion: false },
    '@angular/common': { singleton: true, strictVersion: false },
    '@angular/router': { singleton: true, strictVersion: false },
    '@angular/platform-browser': { singleton: true, strictVersion: false },
    rxjs: { singleton: true },
  },
});
