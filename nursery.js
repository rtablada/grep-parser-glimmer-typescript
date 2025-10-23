const { setup } = require('@ast-grep/nursery')
const languageRegistration = require('./index')

setup({
  dirname: __dirname,
  name: 'glimmer-typescript',
  treeSitterPackage: 'tree-sitter-glimmer-typescript',
  languageRegistration,
  testRunner: (parse) => {
    // add test here
  }
})
