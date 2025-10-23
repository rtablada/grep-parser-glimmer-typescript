# ast-grep napi language for glimmer-typescript

## Installation

In a pnpm project, run:

```bash
pnpm install grep-parser-glimmer-typescript
pnpm install @ast-grep/napi
# install the tree-sitter-cli if no prebuild is available
pnpm install @tree-sitter/cli --save-dev
```

## Usage

```js
import glimmer-typescript from 'grep-parser-glimmer-typescript'
import { registerDynamicLanguage, parse } from '@ast-grep/napi'

registerDynamicLanguage({ glimmer-typescript })

const sg = parse('glimmer-typescript', `your code`)
sg.root().kind()
```
