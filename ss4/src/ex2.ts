const scores: number[] = [8.5, 7.0, 9.0, 6.5, 8.0, 7.5, 9.5, 6.0, 8.5, 7.5];
const average: number = scores.reduce((sum, score) => sum + score, 0) / scores.length;

console.log("Điểm của các sinh viên:", scores);
console.log("Điểm trung bình:", average);