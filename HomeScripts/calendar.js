const now = new Date();
const year = now.getFullYear();          // always the current year
let month = now.getMonth();

function handleScheduleSelected(){
	document.querySelector(".schedule-tab").classList.add("open");
	renderCalendar();
}

function renderCalendar(){
	console.log("render calendar");
	const first = new Date(year, month, 1).getDay();
  	const days = new Date(year, month + 1, 0).getDate();
  	document.getElementById("title").textContent =
    new Date(year, month).toLocaleString("default", { month: "long", year: "numeric" });

  	const cal = document.getElementById("calendar");
  	cal.innerHTML = "";
  	for (let i = 0; i < first; i++) cal.appendChild(document.createElement("span"));
  	for (let d = 1; d <= days; d++) {
    const cell = document.createElement("button");
    cell.textContent = d;
    if (d === now.getDate() && month === now.getMonth()) cell.classList.add("today");
    cal.appendChild(cell);
  }
}
