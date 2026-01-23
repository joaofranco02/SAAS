<<<<<<< HEAD
/** @type {import('eslint').Linter.Config}  */
module.exports = { 
  extends :['@rocketseat/eslint-config/next-js'],
  plugins: ['simple-import-sort'],
  rules: {
    'simple-import-sort/imports': 'error', 
  }
=======
/** @type {import('eslint').Linter.Config} */
module.exports = {
extends: ['@rocketseat/eslint-config/next'],
Plugins: ['simple-import-sort'],
rules: {
  'simple-import-sort/imports': 'error'
}
>>>>>>> 16d1b4aeb55d1da177e8b501acca351655f43f0b
}