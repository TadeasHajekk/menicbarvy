# menicbarvy

Tento projekt je jednoduchá webová aplikace, která demonstruje dynamickou změnu stylu (konkrétně barvy) textového prvku pomocí JavaScriptu. Využívá dvě různé metody pro interakci s uživatelem:

Tlačítka s Datovým Atributem:

Tlačítka (v index.html s třídou .color-change-button) obsahují speciální datový atribut, např. data-color="red".

JavaScript (java.js) poslouchá kliknutí na tato tlačítka a přečte hodnotu z atributu data-color pomocí button.dataset.color.

Tato hodnota je pak použita k nastavení vlastnosti style.color hlavního textu.

Výhoda: Tento přístup je velmi efektivní, protože používá stejný kód pro všechna tlačítka.

Rozbalovací Menu (Select):

Prvek <select> (s id="color-change-select") umožňuje uživateli vybrat barvu ze seznamu.

JavaScript poslouchá událost onchange na tomto prvku.

Při změně volby je aktuálně vybraná hodnota (this.value) použita pro změnu barvy textu.

Struktura souborů:
index.html: Obsahuje základní strukturu webové stránky (nadpis, text k barvení, tlačítka a rozbalovací menu). Odkazuje na CSS a JavaScript soubory.

style.css: Zajišťuje vizuální vzhled stránky (pozadí, stylování textu, tlačítek, menu atd.).

java.js: Zajišťuje veškerou interaktivní logiku popsanou výše, včetně čekání na načtení DOMu (DOMContentLoaded).