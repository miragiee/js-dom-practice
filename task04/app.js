const INPUT_BLOCK = document.querySelector('input');
const CARDS = document.querySelectorAll('.card');

let timerId;

function handleSearch() {
    const searchValue = INPUT_BLOCK.value.trim().toLowerCase();

    CARDS.forEach(card => {
        const cardText = card.textContent.trim().toLowerCase();
        const isMatch = cardText.includes(searchValue);
        card.classList.toggle('hidden', !isMatch);
    });
}

INPUT_BLOCK.addEventListener('input', () => {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
        handleSearch();
    }, 500)
});