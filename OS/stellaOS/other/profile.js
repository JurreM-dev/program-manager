let profile = {
  username: "user",
  pfp: null,
};

const profilePage = `
    <h1>profile</h1>
    <img class="profilePagePfp pfp">
    <input oninput="uploadPfp(this.files[0])" type="file">
    <input onblur="changeUsername(this.value)" type="text" placeholder="username" class="username">
`

document.getElementById("profileBox").addEventListener("pointerdown", () => {
    createStellaWindow("profile", profilePage)
    updateProfilePreview()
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
    updateProfilePreview()
}
function changeUsername(input) {
    profile.username = input;
    updateProfilePreview();
}

function updateProfilePreview() {
  document.querySelectorAll(".username").forEach((display) => {
    display.innerText = profile.username;
    display.value = profile.username;
  });
  updatePfpDisplays();
  saveProfile();
}

function saveProfile() {
    localforage.setItem("stellaOSUser", profile);
}

async function startProfilePreview() {
  const potential = await localforage.getItem("stellaOSUser");
  console.log(potential)
  if(potential) {
    profile = potential
  }
  updateProfilePreview();
}

startProfilePreview()