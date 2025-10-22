
'use strict'

if (process.env.NODE_ENV === 'production') {
  module.exports = require('./solana-kit.cjs.production.min.js')
} else {
  module.exports = require('./solana-kit.cjs.development.js')
}
