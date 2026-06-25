import { format } from '@wasm-fmt/ruff_fmt';

try {
  const code = "def hello():\n  print( 'world' )";
  const result = format(code);
  console.log(result);
} catch (e) {
  console.error(e);
}
