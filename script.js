let currentIndex = 0;

window.onload = () => {
    document.querySelectorAll('.card').forEach((card, index) => {
        if (index === 0) card.classList.remove('hidden');
    });
};

function revealNext(index) {
    if (index !== currentIndex) return;

    const cards = document.querySelectorAll('.card');
    if (currentIndex < cards.length - 1) {
        currentIndex++;
        cards[currentIndex].classList.remove('hidden');
        window.scrollTo({ top: cards[currentIndex].offsetTop - 100, behavior: 'smooth' });
    }
}