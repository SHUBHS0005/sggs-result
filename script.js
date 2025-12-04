function grade(m) {
    if (m >= 90) return "A+";
    if (m >= 80) return "A";
    if (m >= 70) return "B+";
    if (m >= 60) return "B";
    if (m >= 50) return "C";
    if (m >= 40) return "D";
    return "F";
}

function status(m) {
    return m >= 40 ? "PASS" : "FAIL";
}

function generateResult() {
    const table = document.getElementById("resultTable");
    const body = document.getElementById("resultBody");
    body.innerHTML = "";

    const subjects = [
        {name: "Theory of Structure-1", marks: Number(TOS.value)},
        {name: "BMCT", marks: Number(BMCT.value)},
        {name: "Bridge Engineering", marks: Number(BE.value)},
        {name: "Hydropower Engineering", marks: Number(HE.value)},
        {name: "Statical Machine Learning", marks: Number(SML.value)},
        {name: "Geotechnical Engineering", marks: Number(GTE.value)},
    ];

    subjects.forEach(sub => {
        const row = `<tr>
            <td>${sub.name}</td>
            <td>${sub.marks}</td>
            <td>${grade(sub.marks)}</td>
            <td class="${status(sub.marks)}">${status(sub.marks)}</td>
        </tr>`;
        body.innerHTML += row;
    });

    table.style.display = "table";
    confetti();
}

function confetti() {
    for (let i = 0; i < 100; i++) {
        const c = document.createElement('div');
        c.style.position = 'absolute';
        c.style.width = '10px';
        c.style.height = '10px';
        c.style.background = ['#00d4ff','#ff00ff','#00ff00'][Math.floor(Math.random()*3)];
        c.style.left = Math.random()*100 + 'vw';
        c.style.top = '-10px';
        c.style.animation = 'fall 3s linear infinite';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 3000);
    }
}
