
const students = [
  "John Chirk","Yere Kiprop","Odhiambo Musa","Isaac Nyongesa","Njeri Mercy",
  "Joan Nafula","Peter Pere","Kiunga Mwewe","Chocolate Chip","Mercy Manda",
  "Mutindi Sharon","Esther Muthoni","Waitutu Tena","Alice Mkei","Ali Hassan",
  "Mrembo Thera","Mbugua Rere","Ali Adhi","Hoen Oen","Musa Mwei"
];

const attendanceBody = document.querySelector("#attendanceTable tbody");
students.forEach(student => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${student}</td>
    <td>✅</td>
    <td>❌</td>
    <td>✅</td>
    <td>✅</td>
    <td>✅</td>
  `;
  attendanceBody.appendChild(row);
});


const marksBody = document.querySelector("#marksTable tbody");
students.forEach(student => {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${student}</td>
    <td>${Math.floor(Math.random() * 40 + 60)}</td>
    <td>${Math.floor(Math.random() * 40 + 60)}</td>
    <td>${Math.floor(Math.random() * 40 + 60)}</td>
  `;
  marksBody.appendChild(row);
});


function showSection(id) {
  document.querySelectorAll("main section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function checkAnswer(answer) {
  const result = document.getElementById("quizResult");
  if (answer === "Nairobi") {
    result.textContent = "✅ Correct! Nairobi is the capital of Kenya.";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Wrong answer. Try again!";
    result.style.color = "red";
  }
}




