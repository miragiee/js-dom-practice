let btn = document.querySelector('.switch');
let body = document.querySelector('body');

function changeTheme() {
    if (body.classList.contains('light')) {
        body.classList.remove('light');
        body.classList.add('dark');
    }
    else {
        body.classList.remove('dark');
        body.classList.add('light');
    }
}

btn.onclick = () => changeTheme();