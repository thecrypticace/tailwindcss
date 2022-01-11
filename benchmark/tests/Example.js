// @ts-check

import { css } from "../../tests/util/strings.js"
import { benchmark } from "../src/Benchmarks.js"

benchmark({
  name: "run.empty",
  config: () => ({}),
  run: ({ run }) => run(css`
    .test {
      @apply bg-white;
    }
  `),
})
