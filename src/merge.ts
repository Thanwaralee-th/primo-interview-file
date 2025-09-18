// ฟังก์ชัน merge 3 array
export function merge(
  collection_1: number[] = [],
  collection_2: number[] = [],
  collection_3: number[] = []
): number[] {
  // แปลง collection_2 จาก descending -> ascending
  const col2asc = collection_2.slice().reverse();

  // Step 1: merge collection_1 กับ col2asc
  const merged12 = mergeTwoSorted(collection_1, col2asc);

  // Step 2: merge merged12 กับ collection_3
  return mergeTwoSorted(merged12, collection_3);
}

// ฟังก์ชันช่วย merge 2 array ที่เรียงจากน้อยไปมาก
function mergeTwoSorted(arr1: number[] = [], arr2: number[] = []): number[] {
  const result: number[] = [];
  let i = 0,
    j = 0;

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i]! <= arr2[j]!) {
      result.push(arr1[i]!);
      i++;
    } else {
      result.push(arr2[j]!);
      j++;
    }
  }

  // ใส่ element ที่เหลือ
  while (i < arr1.length) {
    result.push(arr1[i]!);
    i++;
  }
  while (j < arr2.length) {
    result.push(arr2[j]!);
    j++;
  }

  return result;
}
