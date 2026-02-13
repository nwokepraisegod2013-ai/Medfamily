const userId = localStorage.getItem("user_id");

function addMember() {
  fetch("../backend/family/add_member.php", {
    method: "POST",
    body: new URLSearchParams({
      user_id: userId,
      name: memberName.value,
      role: role.value
    })
  }).then(loadMembers);
}

function loadMembers() {
  fetch(`../backend/family/get_members.php?user_id=${userId}`)
    .then(r => r.json())
    .then(data => {
      members.innerHTML = data.map(
        m => `<li>${m.name} (${m.role})</li>`
      ).join("");
    });
}

loadMembers();
