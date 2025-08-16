let divs = document.querySelectorAll('div');

divs.forEach((div, index) => {
  if (index < 5) {
    div.style.backgroundImage = `url('imgs/${index + 1}.jpg')`;
  }

  

  div.addEventListener('click', () => {

    document.querySelector('.first').classList.remove('first');
    div.classList.add('first');

  });
});
