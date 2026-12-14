
const img = document.createElement("img")
img.src = 'images/mncTruffles.png'
img.alt = "Mac n' Cheese and Chicken"
img.style.width = '150px'
img.style.height = '150px'
img.style.objectFit = 'cover'
img.style.margin = '40px'
img.style.transform = 'rotate(-20deg)'

const headerElement = document.querySelector('.header')
const foodBlock = document.querySelector('.food-block')

// document.body.appendChild(img)

const foodName = document.querySelector('.name')
const oneLiner = document.querySelector('.one-liner')
const review = document.querySelector('.review')

headerElement.appendChild(img)
foodName.textContent = "Mac n Cheese with Chicken and Garlic Bread"
oneLiner.textContent = "Koramangala, Bangalore's very own banger"
review.textContent = "Well known as Golden Pasta, this delicacy is one of the signature dishes of the infamous Truffles cafe chain. Cooked in a mixture of cheddar and parm, this perfectly cooked elow pasta makes skeptic folks into enthusiasts. Personally, this is one of my most favourite conmfort food. Paired with the golden brown chicken steak, this dish elevates the comfort level to cloud 9!"

