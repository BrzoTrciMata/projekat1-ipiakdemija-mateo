# Projekat 1 Web programiranje

Mateo Veselcic

IPI Akademija stranica sa vjezbi sa novim izgledom i novim stranicama u meniju Student Fun Zone (Bingo, Kviz, Whiteboard, Visual Board, Kanban i Akvarijum).

Uradjeno u HTML, CSS i JavaScript.

## Pokretanje

Otvoriti `index.html` u browseru. Nije potrebno nista instalirati.
Za snimanje u PDF i PNG potreban je internet jer se biblioteke ucitavaju preko linka.

## Stranice

**Bingo**
Oznacavanje polja klikom i snimanje kao PDF.

**Kviz**
5 pitanja i prikaz broja poena. Dodano dugme Pokusaj ponovno.

**Whiteboard**
Crtanje misem, izbor boje i debljine, gumica i cista ploca. Snimanje kao PNG i PDF i slanje mailom.

**Visual Board**
Dodavanje post-it, slika i citata, pomjeranje misem i brisanje pribadacom. Ploca se snima u localStorage. Popravljena greska sa duplim pribadacama poslije ucitavanja. Snimanje kao PDF i slanje mailom.

**Kanban**
Dodavanje zadataka i prevlacenje u kolone To Do, In Progress i Done. Snimanje kao PNG i PDF i slanje mailom.

**Akvarijum**
7 vrsta riba i 5 ukrasa (trava, koral, kamen) i pijesak na dnu. Dodavanje klikom na sliku, pomjeranje misem i brisanje pribadacom. Promjena boje vode. Snimanje kao PNG i PDF i slanje mailom.

**Bonusi u akvarijumu**
Plivanje riba (riba se okrene kad mijenja smjer), mjehurici, cuvanje akvarijuma u localStorage, brojac riba i dugme Ocisti akvarijum.

## Koristenje

**Snimi kao PDF** skida PDF ploce ili akvarijuma.

**Posalji mailom** otvara pop-up za unos maila. Nakon klika na Posalji otvara se mail sa naslovom i tekstom. PDF se dodaje rucno u prilog jer mailto ne moze slati fajlove.

**Akvarijum:** klik na ribu ili ukras ga dodaje, pomjera se misem, a brise na pribadacu koja se pojavi kad je mis iznad.

## Izvori

Kod sa vjezbi (IPI stranica, Bingo, Kviz, Whiteboard, Visual Board, Kanban)

Slike za akvarijum: Kenney Fish Pack, https://kenney.nl/assets/fish-pack (CC0)

html2pdf.js: https://github.com/eKoopmans/html2pdf.js

html2canvas: https://html2canvas.hertzen.com
