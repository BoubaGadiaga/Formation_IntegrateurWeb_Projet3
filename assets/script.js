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
const arrowLeft = document.querySelector('.arrow_left')
const arrowRight = document.querySelector('.arrow_right')

//Création des dots
const dotConteneur = document.querySelector('.dots')
for (let i = 0; i < slides.length; i++) {
	const dot = document.createElement('div')
	dot.classList.add('dot')
	dotConteneur.appendChild(dot)
}

//Selection de l'image et du tagLine
const banner_img = document.querySelector('.banner-img')
const banner_tagLine = document.querySelector('#banner p')

//Fonction pour afficher la slide
function showSlide(index) {
	if (index < 0) {
		index = slides.length - 1
	}
	else if (index >= slides.length) {
		index = 0
	}
	banner_img.src = `./assets/images/slideshow/${slides[index].image}`
	banner_tagLine.innerHTML = slides[index].tagLine

	//Ajout de la classe dot_selected au dot correspondant à la slide affichée
	for (let i = 0; i < dotConteneur.children.length; i++) {
		if (i === index) {
			dotConteneur.children[i].classList.add('dot_selected')
		}
		else {
			dotConteneur.children[i].classList.remove('dot_selected')
		}
	}
	return index
}

let currentSlide = 0
showSlide(currentSlide)


//Ecoute de chaque fleche
arrowRight.addEventListener('click', () => {
	currentSlide++
	currentSlide = showSlide(currentSlide)
})
arrowLeft.addEventListener('click', () => {
	currentSlide--
	currentSlide = showSlide(currentSlide)
})

//Changement de slide toutes les 5 secondes
setInterval(() => {
	currentSlide = showSlide(++currentSlide)
}, 5000)