/* 

You are given an array of integers nums, there is a sliding window of size k which is moving from the very left of the array to the very right. You can only see the k numbers in the window. Each time the sliding window moves right by one position.

Return the max sliding window. 

*/

// Not Eficient for many elements
export function maxSlidingWindow(nums: number[], k: number): number[] {
  const result = [];
  let leftPointer = 0;
  let maxNumber;

  for (let i = k; i <= nums.length; i++) {
    const subArray = nums.slice(leftPointer, i);
    maxNumber = Math.max(...subArray);
    result.push(maxNumber);
    leftPointer++;
  }

  return result;
};
