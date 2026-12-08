let profile = {
  username: "user",
  pfp: null,
};

const profilePage = `
    <h1>profile</h1>
    <img class="profilePagePfp pfp">
    <input oninput="uploadPfp(this.files[0])" type="file">
`

document.getElementById("profileBox").addEventListener("pointerdown", () => {
    createStellaWindow("profile", profilePage)
});

function pfpLinkMaker() {
  if (profile.pfp) {
    const pfpURL = URL.createObjectURL(profile.pfp);
    return pfpURL;
  }
  return null;
}

function updatePfpDisplays() {
    const potential = pfpLinkMaker();
    if(!potential) {
        return;
    }
    document.querySelectorAll(".pfp").forEach((img) => {
        img.src = potential;
    })
}

function uploadPfp(input) {
    profile.pfp = input;
    updatePfpDisplays()
}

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