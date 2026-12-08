let profile = {
  username: "user",
  pfp: null,
};

const profilePage = `
    <h1>profile</h1>
    <img class="profilePagePfp">
`

document.getElementById("profileBox").addEventListener("pointerdown", () => {
    createStellaWindow("profile", profilePage)
});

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