'use strict'
var merge = require('webpack-merge')
var prodEnv = require('./prod.env')

// Same settings as prod.env.js (and the same environment variable overrides)
module.exports = merge(prodEnv, {
  NODE_ENV: '"development"'
})
