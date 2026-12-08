let profile = {
  username: "user",
  pfp: null,
};

document.getElementById("profileBox").addEventListener("pointerdown", () => {});

function updateProfilePreview() {
  document.querySelectorAll(".username").forEach((display) => {
    display.innerText = profile.username;
  });
}

async function startProfilePreview() {
  const potential = await localforage.getItem("stellaOSUser");
  if(potential) {
    profile = potential
  }
  updateProfilePreview();
}

startProfilePreview()