const INPUT_BLOCK = document.querySelector('input');
const ADD_BTN = document.querySelector('.add');
const LIST = document.querySelector('.list');

function deleteItem(item) {
    item.remove();
}

function addItem() {
    INPUT_BLOCK.placeholder = 'Введите текст';
    if (INPUT_BLOCK.value.trim() !== "") {
        const item = document.createElement('li');
        const span = document.createElement('span');
        const button = document.createElement('button');

        span.textContent = INPUT_BLOCK.value + ' ';
        button.textContent = 'Удалить';
        button.onclick = () => deleteItem(item);

        item.append(span, button);

        LIST.append(item);
        INPUT_BLOCK.value = "";
    }
    else {
        INPUT_BLOCK.placeholder = 'Вы не можете создать пустую заметку!';
    }
}


ADD_BTN.onclick = () => addItem();