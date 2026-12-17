# Fastest Log Secret Redactor: Mask PII & Keys

[![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![make.fun rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rieztu/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![make.fun reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/rieztu/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Entry for the make.fun bounty
[Fastest Log Secret Redactor: Mask PII & Keys](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f).

`main.ts` is a dependency-free Node program. It reads raw log text
(from `/input/<id>.in` when the harness provides it, otherwise stdin)
and writes the sanitized text, leaving every non-sensitive character
untouched byte for byte. Replacements run in the exact specified
order:

1. API tokens `/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g` → `[KEY]`
2. Email addresses `/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g` → `[EMAIL]`
3. 16-digit card sequences `/\b(?:\d{4}[- ]?){3}\d{4}\b/g` → `[CARD]`

Speed comes from doing exactly three native regex `replace` passes
over the whole input — all scanning stays in the engine's C++ regex
implementation, with no per-line or per-character JavaScript work.
The text is handled as latin1 so each byte maps to one character and
non-ASCII bytes pass through unchanged.

## Run it

```sh
printf 'user=alice@example.com token=sk_live_AbCd1234EfGh card=4532-1111-2222-3333 ok=200\n' | node main.ts
# user=[EMAIL] token=[KEY] card=[CARD] ok=200
```

## License

MIT — see [LICENSE](LICENSE).
