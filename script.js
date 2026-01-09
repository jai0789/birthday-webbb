function startExperience() {
  document.getElementById("startScreen").classList.remove("active");
  document.getElementById("mainContent").classList.add("active");

  const music = document.getElementById("bgMusic");
  music.volume = 0;
  music.play().catch(()=>{});

  let v = 0;
  const fade = setInterval(() => {
    if (v < 0.8) {
      v += 0.02;
      music.volume = v;
    } else {
      clearInterval(fade);
    }
  }, 200);
}

function noClick() {
  alert("Ek chhota sa dreamy surprise hai 😊 dekh lo!");
}

function revealFinal() {
  document.getElementById("finalMessage").classList.remove("hidden");
}
