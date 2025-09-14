
// select DOM

const generateBtn = document.getElementById('generate-btn');
const paletteContainer = document.querySelector('.palete-container');



generateBtn.addEventListener('click', generatePalette);

paletteContainer.addEventListener('click',function(e){
       if(e.target.classList.contains('copy-btn')){
          const hexValue = e.target.previousElementSibling.textContent;
          navigator.clipboard
          .writeText(hexValue)
          .then(()=>{showCopySuccess(e.target)})
          .catch((err=>{console.error('Failed to copy text: ', err)}))
          
       }else if(e.target.classList.contains('color')){
          const hexValue = e.target.nextElementSibling.querySelector('.hex-value').textContent;

           navigator.clipboard
          .writeText(hexValue)
          .then(()=>{showCopySuccess(e.target.nextElementSibling.querySelector('.copy-btn'))})
          .catch((err=>{console.error('Failed to copy text: ', err)}))
       }
})

function showCopySuccess(elament){

          elament.classList.remove("far","fa-copy");
          elament.classList.add("fas","fa-check");

          elament.style.color = "#4BB543";

          setTimeout(()=>{
                    elament.classList.remove("fas","fa-check");
                    elament.classList.add("far","fa-copy");
                    elament.style.color = "";
          },1000);
}


function generatePalette() {

          const colors = [];
          for (let i = 0; i < 5; i++) {
                   colors.push(generateRandomColor());
          }

          updatePaletteDisplay(colors);
}

function generateRandomColor() {
          const letters = "0123456789ABCDEF";
          let color = '#';
          for (let i = 0; i < 6; i++) {
                   color += letters[Math.floor(Math.random() * 16)];
          }
          return color;
}

function updatePaletteDisplay(colors) {
          const colorBoxes = document.querySelectorAll('.color-box');

          colorBoxes.forEach((box, index) => {
                 
                    const color = colors[index];
                    const colorDiv = box.querySelector('.color');     
                    const hexValue = box.querySelector('.hex-value');

                    colorDiv.style.backgroundColor = color;
                    hexValue.textContent = color;
          });
}


// generatePalette();


