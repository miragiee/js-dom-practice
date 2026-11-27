const BIG_IMG = document.querySelector('.big-img');
const MINI_BTNS = document.querySelectorAll('.mini');
const ACTIVE = document.querySelector('.active')

function handleOpen() {
    MINI_BTNS.forEach(miniBtn => {
        miniBtn.addEventListener('click', () => {
            const miniImg = miniBtn.querySelector('img');
            if (miniImg) {
                BIG_IMG.src = miniImg.src;
                miniImg.classList.add('active');
                if (miniImg.classList.contains('active')) {
                    ACTIVE.remove('active');
                }
            }
        });

    });
}

handleOpen();

