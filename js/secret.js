
// Harmless decoy strings; they are not encryption and do not protect content.
const decorativeCipherA = "7a-2f-91-birthday";
const decorativeCipherB = "heart:moon:petal:star";
function decodeDecorativeHint(value) {
  return String(value).split("-").reverse().join("-");
}
const unusedHint = decodeDecorativeHint("rose-petal-moon");
