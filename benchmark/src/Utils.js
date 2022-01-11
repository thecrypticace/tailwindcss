// @ts-check

/**
 * @param {bigint[]} nums
 */
export function calculateStats(...nums) {
  // 1. Throw out the outliers in the data set
  // This means keeping the middle 80% of the *sorted* data
  nums = nums.sort().slice(Math.floor(nums.length / 5), Math.floor(nums.length * 4 / 5))

  let min = nums[0], max = nums[0], total = 0n

  for (const n of nums) {
    min = n < min ? n : min
    max = n > max ? n : max
    total += n
  }

  return {
    min: Number(min),
    max: Number(max),
    avg: Number(total / BigInt(nums.length)),
    range: Number(max) - Number(min),
  }
}

/**
 * @template T
 * @param {() => Promise<T>} fn
 */
export async function usage(fn) {
  const timeStart = process.hrtime.bigint()
  const memoryStart = process.memoryUsage.rss()
  const result = await fn()
  const timeElapsed = process.hrtime.bigint() - timeStart
  const memoryUsed = BigInt(process.memoryUsage.rss() - memoryStart)

  return {
    result,
    timeElapsed,
    memoryUsed,
  }
}
