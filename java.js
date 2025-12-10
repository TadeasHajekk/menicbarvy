document.addEventListener('DOMContentLoaded', () => {
    // 1. Změna barvy pomocí tlačítek (využití třídy a data atributu)
    const tlacitka = document.querySelectorAll('.color-change-button');
    const hlavniText = document.querySelector('#hlavni-text');

    // Projdi všechna tlačítka se třídou '.color-change-button'
    tlacitka.forEach(button => {
        // Přiřaď funkci, která se spustí po kliknutí na tlačítko
        button.onclick = () => {
            // Změň barvu textu '#hlavni-text' na hodnotu uloženou v data-color
            // data-color se načte pomocí 'button.dataset.color'
            hlavniText.style.color = button.dataset.color;
        };
    });

    // 2. Změna barvy pomocí rozbalovacího menu (select)
    const selectMenu = document.querySelector('#color-change-select');

    // Přiřaď funkci, která se spustí při každé změně hodnoty v menu
    selectMenu.onchange = function() {
        // Změň barvu textu '#hlavni-text' na aktuálně vybranou hodnotu z menu
        // Aktuální hodnota je uložena v 'this.value' (kde 'this' je element select)
        hlavniText.style.color = this.value;
    };
});