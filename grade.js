const score = 87;
let grade;

if (score >= 90) grade = "A";
else if (score >= 80) grade = "B";
else if (score >= 70) grade = "C";
else if (score >= 60) grade = "D";
else grade = "F";

const status = score >= 51 ? "passed" : "not passed";

switch (grade) {
  case "A":
    console.log("Excellent!");
    break;
  case "B":
    console.log("Very good!");
    break;
  case "C":
    console.log("Good!");
    break;
  case "D":
    console.log("Needs improvement!");
    break;
  case "F":
    console.log("Failed!");
    break;
  default:
    console.log("Invalid grade!");
}

console.log("Score:", score);
console.log("Grade:", grade);
console.log("Status:", status);