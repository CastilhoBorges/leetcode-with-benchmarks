import { maxSlidingWindow } from '..';
import { benchmark } from '../../../../utils/benchmark';
import { generateRandomArray } from '../../../../utils/generate-random-array';

function testMaximumSum(input: { arr: number[]; k: number }): number[] {
  return maxSlidingWindow(input.arr, input.k);
}

async function runBenchmark() {
  await benchmark(
    'Max Sliding Window',
    testMaximumSum,
    generateRandomArray,
    [10, 100, 1000, 10000, 100000],
    'max-sliding-window.png'
  );
}

runBenchmark().catch(console.error);
