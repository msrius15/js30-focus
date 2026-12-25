const form = document.getElementById("task-form");

const token =
  "eyJhbGciOiJFUzI1NiIsImtpZCI6Ijc0ZDkxNmJlLTEwMGEtNDA1OS04NTc4LTMyN2VhMjFhYjU5YSIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL3dlcmlsd25jbmx0bHN0cGdqb2ZnLnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiI4MzRjMDVkYi0zNGIzLTQwYzktYWU1ZS03Njc0ZTJiMjkwOWUiLCJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzk4MTk3MjY1LCJpYXQiOjE3OTgxOTM2NjUsImVtYWlsIjoidDRscGEubWFyaXVzQGdtYWlsLmNvbSIsInBob25lIjoiIiwiYXBwX21ldGFkYXRhIjp7InByb3ZpZGVyIjoiZW1haWwiLCJwcm92aWRlcnMiOlsiZW1haWwiXX0sInVzZXJfbWV0YWRhdGEiOnsiZW1haWxfdmVyaWZpZWQiOnRydWV9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzk4MTkzNjY0fV0sInNlc3Npb25faWQiOiJmN2M1MmQ3ZC00NTI1LTQ2MzctYTExOS1jMzE3MGJiZjY4YzgiLCJpc19hbm9ueW1vdXMiOmZhbHNlfQ.yp-iBPfEwEwtjpkOL9EIUv_Kaf4rmdqoqF-AL-yPQuWfoMYHgqscBfdgehNSl9WGyKpT2t9FIFvlAB3zSoMdIQ";
const projectId = "9f466ab7-7a4e-4222-8014-05eb2accc791";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const title = data.get("title");
  const minutes = Number(data.get("minutes"));

  const res = await fetch("/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      title,
      minutes,
      project_id: projectId,
    }),
  });

  if (!res.ok) {
    console.log("Rejected:", res.status, await res.json());
    return;
  }

  const created = await res.json();
  console.log("saved:", created);
  form.reset();
});
