// 1. Selecteer de button waarmee ik mijn menu open.
// Ik heb twee interacties voor deze hamburger menu. Eerste button is de .menu-button die ik wil gaan selecteren. 
// Dan om hem te sluiten, heb ik een .close-button om het hamburger menu weer te sluiten.

//variable, name            function      variable value
const menuButton = document.querySelector('.menu-button');
const closeButton = document.querySelector('.close-button');

// 2. Wacht tot iemand erop klikt.
// Allebei de buttons moeten luisteren naar een "click" voordat ze hun opdracht doorvoeren.

menuButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);

console.log()
// 3. Verander de class van mijn <nav>, zodat deze zichtbaar wordt.
// nadat .menu-button wordt ingedrukt, komt .mainmenu-open naast .mainmenu te staan en zijn er 
// twee classes tegelijkertijd actief. Als .close-button dan wordt ingedrukt, gaat .mainmenu-open er weer af en gaat het menu
// weer dicht. .close-button zit in .mainmenu, dus die verschijnt en verdwijnt mee.
// .menu-button zit in de header, blijft daardoor staan en wordt dan bedekt door het schermvullende menu. 

function openMenu() {
  document.querySelector('nav').classList.add('mainmenu-open');

}

function closeMenu() {
    document.querySelector('nav').classList.remove('mainmenu-open');
}

