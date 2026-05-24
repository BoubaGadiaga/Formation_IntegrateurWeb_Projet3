const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]


// Selection des flèches
const arrow_left = document.querySelector('.arrow_left')
const arrow_right = document.querySelector('.arrow_right')

//Création des dots
const dots = document.querySelector('.dots')
for (let i = 0; i < slides.length; i++) {
	const dot = document.createElement('div')
	dot.classList.add('dot')
	dots.appendChild(dot)
}

//Ajout de la classe dot_selected
let currentSlide = 0
dots.children[currentSlide].classList.add('dot_selected')

//Ecoute de chaqu fleche
arrow_right.addEventListener('click', () => {
	alert('Vous avez cliquez sur la droite')
})
arrow_left.addEventListener('click', () => {
	alert('vous avez cliquez sur la gauche')
})