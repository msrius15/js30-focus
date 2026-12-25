const form = document.getElementById("task-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const title = data.get("title");
  const minutes = Number(data.get("minutes"));
  const res = await fetch("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, minutes }),
  });

  if (!res.ok) {
    console.log("Rejected:", res.status, await res.json());
    return;
  }
});
