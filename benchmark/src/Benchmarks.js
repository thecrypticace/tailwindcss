// @ts-check

/**
 * @typedef {object} BenchmarkHelpers
 * @property {(input: string) => Promise<import('postcss').Result>} run
 */

/**
 * @typedef {object} BenchmarkInfo
 * @property {string} name
 * @property {() => any|Promise<any>} config
 * @property {(helpers: BenchmarkHelpers) => Promise<import('postcss').Result>} run
 */

export class Benchmarks {
  static #shared = new Benchmarks()
  static get shared() {
    return this.#shared
  }

  /**
   * @type {Map<string, BenchmarkInfo>}
   */
  #list = new Map()

  add(info) {
    this.#list.set(info.name, info)
  }

  list() {
    return Array.from(this.#list.keys())
  }

  find(name) {
    return this.#list.get(name)
  }
}

/**
 * @param {BenchmarkInfo} info
 */
export function benchmark(info) {
  Benchmarks.shared.add(info)
}
