import type { Config } from "eslint/config";
import { defineConfig } from "eslint/config";
import eslintPluginUnicorn from "eslint-plugin-unicorn";

export function unicornConfig(): Config[] {
  return defineConfig(
    eslintPluginUnicorn.configs.recommended,

    // Rules
    {
      rules: {
        // Not enabled by default
        // "unicorn/comma-spacing": ["warn"],
        "unicorn/comment-content": ["warn"],
        // "unicorn/consistent-arrow-return-style": ["warn"],
        "unicorn/consistent-destructuring": ["error"],
        "unicorn/consistent-function-style": ["error"],
        "unicorn/custom-error-definition": ["warn"],
        // "unicorn/id-match": ["error"],
        // "unicorn/indent": ["warn"],
        "unicorn/iteration-fallback-style": ["warn"],
        // "unicorn/key-name-casing": ["error"],  // Can be enabled for JSON
        // "unicorn/no-array-front-mutation": ["error"],
        "unicorn/no-async-promise-finally": ["error"],
        // "unicorn/no-barrel-files": ["error"],
        "unicorn/no-caught-error-message-rewrite": ["error"],
        "unicorn/no-invalid-file-input-accept": ["warn"],
        // "unicorn/no-javascript-url": ["error"], // Can be enabled for HTML
        // "unicorn/no-keyword-prefix": ["error"],
        // "unicorn/no-loss-of-precision": ["error"], // Can be enabled for JSON
        // "unicorn/no-manually-wrapped-comments": ["warn"],
        // "unicorn/no-missing-local-resource": ["warn"],
        "unicorn/no-repeated-call-wrappers": ["error"],
        "unicorn/no-two-element-array-literal-loop": ["error"],
        "unicorn/no-unnecessary-default-arguments": ["warn"],
        "unicorn/no-unreadable-new-expression": ["error"],
        "unicorn/no-unsafe-dom-html": ["error"],
        // "unicorn/no-unused-properties": ["error"],
        // "unicorn/prefer-dispose": ["error"],
        "unicorn/prefer-error-is-error": ["warn"],
        "unicorn/prefer-import-meta-properties": ["warn"],
        "unicorn/prefer-iterator-concat": ["warn"],
        "unicorn/prefer-json-import": ["error"],
        "unicorn/prefer-regexp-escape": ["warn"],
        "unicorn/prefer-short-arrow-method": ["warn"],
        "unicorn/prefer-temporal": ["warn"],
        "unicorn/prefer-uint8array-base64": ["error"],
        "unicorn/prefer-uint8array-hex": ["warn"],
        // "unicorn/require-frontmatter-fields": ["error"],
        "unicorn/require-post-message-target-origin": ["error"],
        "unicorn/string-content": ["warn"],
        // "unicorn/try-complexity": ["error"],

        // Deactivated by me
        "unicorn/filename-case": ["off"],
        "unicorn/no-null": ["off"],
        "unicorn/name-replacements": ["off"],
        "unicorn/prefer-ternary": ["off"],
      },
    },
  );
}
