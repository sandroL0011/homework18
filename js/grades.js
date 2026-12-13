const nameAnswer = prompt("სტუდენტის სახელი:");

const student = (nameAnswer && nameAnswer.trim()) ? nameAnswer.trim() : "სტუდენტი";

const scoreAnswer = prompt("ქულა (0–100):");
const score = Number(scoreAnswer);

console.log(`სტუდენტი: ${student}`);

if (scoreAnswer === null || scoreAnswer.trim() === "" || !(score >= 0 && score <= 100)) {
    console.log("ქულა არასწორია — ჩაწერე რიცხვი 0-დან 100-მდე.");

    alert("ქულა არასწორია — ჩაწერე რიცხვი 0-დან 100-მდე.");
} else {
    const attended = confirm("სტუდენტი ყველა გაკვეთილს ესწრებოდა?");
    const bonusScore = attended ? Math.min(score + 5, 100) : score;

    console.log(`ქულა ბონუსით: ${bonusScore}`);

    let grade;
    if (bonusScore >= 91 && bonusScore <= 100) {
        grade = "A";
    } else if (bonusScore >= 81 && bonusScore <= 90) {
        grade = "B";
    } else if (bonusScore >= 71 && bonusScore <= 80) {
        grade = "C";
    } else if (bonusScore >= 61 && bonusScore <= 70) {
        grade = "D";
    } else if (bonusScore >= 51 && bonusScore <= 60) {
        grade = "E";
    } else if (bonusScore >= 41 && bonusScore <= 50) {
        grade = "FX";
    } else {
        grade = "F";
    }

    let comment;
    switch (grade) {
        case "A":
            comment = "ფრიადი!";
            break;
        case "B":
            comment = "ძალიან კარგი";
            break;
        case "C":
            comment = "კარგი";
            break;
        case "D":
            comment = "დამაკმაყოფილებელი";
            break;
        case "E":
            comment = "საკმარისი";
            break;
        case "FX":
            comment = "შეგიძლია გადააბარო";
            break;
        default:
            comment = "ვერ ჩააბარე — სცადე ხელახლა";
    }

    const result = grade === "F" || grade === "FX" ? "ვერ ჩააბარა" : "ჩააბარა";

    console.log(`ქულა: ${bonusScore}`);
    console.log(`შეფასება: ${grade}`);
    console.log(`კომენტარი: ${comment}`);
    console.log(`სტატუსი: ${result}`);

    (grade === "A" || grade === "B") && console.log("წარჩინებული სტუდენტი ⭐");

    alert(`${student} — ${grade} (${result})`);
}
