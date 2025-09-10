function addNote() {
    document.querySelector('.container').insertAdjacentHTML('beforeend',
   `<div class="primary-sheet">
        <div class="sheet">
            <div class="primary-pin"></div>
            <div class="pin"></div>
            <textarea  maxlength="245"></textarea> 
            <div class="lines">
                <div class="line"></div>
                <div class="line"></div>
                <div class="line"></div>
                <div class="line"></div>
                <div class="line"></div>
                <div class="line"></div>
                <div class="line"></div>
                <div class="line"></div>
                <div class="line"></div>
                <div class="line"></div>
            </div>  
        </div>
    </div>`);
    refreshColors()
}


let colors = ['lightskyblue', 'yellow', 'red'];

function refreshColors() {
    const primary_pins = document.querySelectorAll('.sheet > .primary-pin');
    const pins = document.querySelectorAll('.sheet > .pin');

    primary_pins.forEach((el, i) => {
      el.style.backgroundColor = colors[i % colors.length];
    });
    
    pins.forEach((el, i) => {
      el.style.backgroundColor = colors[i % colors.length];
    });
}
refreshColors()


function splitColors(str) {
  str = str.trim().toLowerCase();
  let result = '';

  for (let i = 0; i < str.length; i++) {
    if (str[i] === ' ' && str[i - 1] === ' ') {
      continue;
    }
    result += str[i];
  }

  return result.split(' ')
}

const form = document.getElementById('colorsForm');

form.addEventListener('submit',
    function(event) {
        event.preventDefault();

        const formData = new FormData(form);
        const colorsData = formData.get('colors');

        colors = splitColors(colorsData);
        refreshColors();
    });