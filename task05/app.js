const BIG_IMG = document.querySelector('.big-img');
const MINI_BTNS = document.querySelectorAll('.mini');

function handleOpen() {
  MINI_BTNS.forEach(miniBtn => {
    miniBtn.addEventListener('click', () => {
      const miniImg = miniBtn.querySelector('img');
      
      if (miniImg) {
        const currentActive = document.querySelector('.mini img.active');
        if (currentActive) {
          currentActive.classList.remove('active');
        }

        BIG_IMG.src = miniImg.src;
        miniImg.classList.add('active');
      }
    });
  });
}

handleOpen();
