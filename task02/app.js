const MAX_CHARS = 100;
const LABEL = document.querySelector('label');
const INPUT_BLOCK = document.querySelector('input')

function handleCharCount() {
    console.log(INPUT_BLOCK.value.length);
    LABEL.innerText = `Введено: ${INPUT_BLOCK.value.length}/100`;

    if (INPUT_BLOCK.value.length > MAX_CHARS) LABEL.classList.add('full');
    else LABEL.classList.remove('full')

}

INPUT_BLOCK.oninput = () => handleCharCount();