import { isSortedArray } from "../utils/isSortedArray";
import { shuffleArry } from "../utils/shuffleArry";

export function bogoSort(arr: number[]): number[] {
  while (!isSortedArray(arr)) {
    console.log("Current array:", arr);
    shuffleArry(arr);
  }
  console.log("Current array:", arr);
  return arr;
}
