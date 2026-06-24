// Creating something nice with the cat facts APIs

document.querySelector('.advice-button').addEventListener('click', getAdvice)
document.querySelector('.quotes-button').addEventListener('click', getQuote)

function getAdvice(){
  const url = "https://api.adviceslip.com/advice"
  fetch(url)
      .then(res => res.json()) // parse response as JSON
      .then(data => {
        console.log("I just fetched the api for you, hold on")
        console.log(data.slip.advice)

        let listOfAdvice = document.createElement('li')
        listOfAdvice.classList = "list-of-advice"
        listOfAdvice.innerText = data.slip.advice 
        document.querySelector("#advice").appendChild(listOfAdvice)
         
      })
      .catch(err => {
          console.log(`error ${err}`)
      });
}


function getQuote(){
  const url = "https://zenquotes.io/api/quotes/author/"
  fetch(url)
      .then(res => res.json()) // parse response as JSON
      .then(data => {
        console.log("I just fetched the api for you, hold on")
        console.log(data.q)
        console.log(data.a)
        document.querySelector('h4').innerText = data.q
        document.querySelector('#p').innerText = data.a
      })
      .catch(err => {
          console.log(`error ${err}`)
      });
}

