const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  remotes: {
    "mfe": "http://localhost:4201/remoteEntry.js",  
     "reactApp": "http://localhost:4300/assets/remoteEntry.js", // Vite exposes from assets  
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

});
