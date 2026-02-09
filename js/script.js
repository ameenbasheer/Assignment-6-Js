
let buttonClick = document.getElementById("submit")
buttonClick.addEventListener("click", () => {
    let sub1 = Number(document.getElementById("m1").value)
    let sub2 = Number(document.getElementById("m2").value)
    let sub3 = Number(document.getElementById("m3").value)
    let sub4 = Number(document.getElementById("m4").value)
    let sub5 = Number(document.getElementById("m5").value)
    if (sub1 && sub2 && sub3 && sub4 && sub5) {
        let total = sub1 + sub2 + sub3 + sub4 + sub5
        let grade = gradeCalculate(total)
        let average = total / 5
        console.log(total, average);
        if (sub1 <= 100 && sub2 <= 100 && sub3 <= 100 && sub4 <= 100 && sub5 <= 100) {
            document.getElementById("total").value = total
            document.getElementById("average").value = average
            document.getElementById("grade").value = grade
        }
        else {
            alert("maximum 100 marks per subject")
        }
    } else {
        alert("Please enter all marks");
    }
})

function gradeCalculate(total) {
    if (total <= 500 && total > 400) {
        return "A"
    }
    if (total <= 400 && total > 300) {
        return "B"
    }
    if (total <= 300 && total > 200) {
        return "C"
    }
    if (total <= 200 && total > 100) {
        return "D"
    }
    if (total <= 100 && total > 0) {
        return "E"
    }
}