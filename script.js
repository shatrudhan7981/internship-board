const data = [
  { title: "Frontend Intern", company: "UptoSkills", location: "Remote", type: "remote", stipend: "₹10,000 / month", duration: "3 Months" },
  { title: "Backend Intern", company: "TechNova", location: "Jaipur", type: "onsite", stipend: "₹15,000 / month", duration: "6 Months" },
  { title: "UI/UX Intern", company: "DesignHub", location: "Remote", type: "remote", stipend: "₹8,000 / month", duration: "2 Months" },
  { title: "Data Analyst Intern", company: "DataCare", location: "Delhi", type: "onsite", stipend: "₹12,000 / month", duration: "3 Months" },
  { title: "Full Stack Intern", company: "CodeKaro", location: "Remote", type: "remote", stipend: "₹20,000 / month", duration: "6 Months" },
  { title: "Marketing Intern", company: "GrowthX", location: "Mumbai", type: "onsite", stipend: "Unpaid", duration: "1 Month" },
];
const board = document.getElementById("board");
const search = document.getElementById("search");
let currentFilter = "all";
function render() {
  const q = search.value.toLowerCase();
  board.innerHTML = "";
  data.filter(item => {
    const matchSearch = item.title.toLowerCase().includes(q) || item.company.toLowerCase().includes(q);
    const matchFilter = currentFilter === "all" ? true : currentFilter === "paid" ? item.stipend !== "Unpaid" : item.type === currentFilter;
    return matchSearch && matchFilter;
  }).forEach(item => {
    board.innerHTML += `<article class="card"><h2>${item.title}</h2><p><strong>${item.company}</strong></p><p>📍 ${item.location} | ⏰ ${item.duration}</p><p>💰 ${item.stipend}</p><button aria-label="Apply for ${item.title}">Apply Now</button></article>`;
  });
}
search.addEventListener("input", render);
document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});
render();
