import { isSortedArray } from "../utils/isSortedArray";
import { shuffleArry } from "../utils/shuffleArry";

export function bogoSort(arr: number[]): number[] {
  while (!isSortedArray(arr)) {
    shuffleArry(arr);
  }
  return arr;
}
