#!/usr/bin/env node
// @ts-check

import glob from "fast-glob"
import { Benchmarks } from "./Benchmarks.js"

export async function load() {
  for (const file of await glob([`${__dirname}/../tests/*.js`])) {
    require(file)
  }

  return Benchmarks.shared
}
