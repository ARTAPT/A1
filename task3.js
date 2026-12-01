function getGrade(score) {
    if (score >= 80) {
        return "A";
    } else if (score >= 70) {
        return "B";
    } else if (score >= 60) {
        return "C";
    } else {
        return "F";
    }
}

const testScores = [85, 72, 65, 50];

testScores.forEach(score => {
    const grade = getGrade(score);
    console.log(`${grade}`);
});
