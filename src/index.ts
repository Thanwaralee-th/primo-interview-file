import { merge } from "./merge";

const collection_1 = [2, 3, 5];
const collection_2 = [6, 4, 2]; // descending
const collection_3 = [7, 9, 10];

const result = merge(collection_1, collection_2, collection_3);

console.log("Merged result:", result);
