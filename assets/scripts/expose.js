// expose.js


window.addEventListener('DOMContentLoaded', init);

function init() {
  // TODO

  // change picture/audio based on input
  const selectElement = document.querySelector("#horn-select");
  const image = document.querySelector("img");
  const button = document.querySelector("button");
  const audio = document.querySelector("audio");
  const jsConfetti = new JSConfetti();
  let result;
  

  selectElement.addEventListener("change", function() {
    result = event.target.value
    console.log(result)
    image.src = `assets/images/${result}.svg`;
    audio.src = `assets/audio/${result}.mp3`;
  });

  // click to play horn sound
  button.addEventListener("click", function() {
    if (result === "party-horn"){
      jsConfetti.addConfetti({
        emojis: ['💩'],
        confettiNumber: 100,
        emojiSize: 100,
      })
    }
    audio.play();
  });

  // changing volume on slider
  const volumeElement = document.querySelector("#volume")
  const volumeIcon = document.querySelector("#volume-controls img")

  volumeElement.addEventListener("input", function(){
    const volumeLevel = event.target.value; // curr vol llvl

    if (volumeLevel >= 1 && volumeLevel < 33) {
      volumeIcon.src = `assets/icons/volume-level-1.svg`;
    } else if (volumeLevel >= 33 && volumeLevel < 67){
      volumeIcon.src = `assets/icons/volume-level-2.svg`
    } else if (volumeLevel >= 67) {
      volumeIcon.src = `assets/icons/volume-level-3.svg`
    } else {
      volumeIcon.src = `assets/icons/volume-level-0.svg`
    }

    const audioLevel = volumeLevel * 0.01
    audio.volume = audioLevel
  })

}