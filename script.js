const book = document.getElementById('magicBook');

book.addEventListener('click', () => {
    book.style.transform = 'scale(1.3)';
    book.style.filter = 'drop-shadow(0 0 40px gold)';
    setTimeout(() => {
        alert('The book opens... (Next: Add page animation!)');
    }, 1200);
});
