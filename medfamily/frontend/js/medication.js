function addMedication() {
  fetch("../backend/medication/add_medication.php", {
    method: "POST",
    body: new URLSearchParams({
      member_id: 1,
      name: medName.value,
      schedule: schedule.value,
      dosage: dosage.value,
      notes: notes.value
    })
  }).then(r => r.json()).then(console.log);
}
