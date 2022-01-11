#!/usr/bin/env node
// @ts-check

import postcss from "postcss"
import { load } from "./Loader.js"
import { calculateStats, usage } from "./Utils"

// @ts-ignore
import tailwind from "../../src"

/**
 * @param {import('./Benchmarks.js').BenchmarkInfo} info
 */
async function work(info) {
  const config = await info.config()
  const processor = postcss(tailwind(config))

  /** @type {import("./Benchmarks.js").BenchmarkHelpers} */
  const helpers = {
    run: (input) => processor.process(input, {
      from: undefined,
    })
  }

  const N = 1000
  const stats = {
    /** @type {BigInt64Array} */
    times: new BigInt64Array(N),

    /** @type {BigInt64Array} */
    memory: new BigInt64Array(N),
  }

  for (let i = 0; i < N; i++) {
    const results = await usage(() => info.run(helpers))

    stats.times[i] = results.timeElapsed
    stats.memory[i] = results.memoryUsed
  }

  return {
    name: info.name,
    time: calculateStats(...stats.times),
    memory: calculateStats(...stats.memory),
  }
}

/**
 * @param {string[]} argv
 */
async function run(argv) {
  const benchmarks = await load()

  const name = argv[2]
  const info = benchmarks.find(name)
  if (!info) {
    console.error(`Unable to find benchmark named ${name}`)
    console.debug("The available benchmarks are:")
    console.debug(benchmarks.list().join(", "))
    process.exit(1)
  }

  const results = await work(info)

  console.log(JSON.stringify(results))
}

run(process.argv)
