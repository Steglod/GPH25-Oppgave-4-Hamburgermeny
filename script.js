console.log('Hello!');

const button = document.querySelector('#button');
console.log(button);

//const buttonTwo = document.querySelector('#buttonTwo');
//console.log(buttonTwo);

function headerOpenerAction() {
  console.log('Er nav usynlig?');

  const headerList = document.querySelector('#headerList');
  console.log(headerList);

  headerList.classList.add('headerOpen');
  headerList.classList.remove('headerClose');

  button.classList.replace('buttonVisible', 'buttonHidden');
  //button.classList.remove('buttonVisible');

  //buttonTwo.classList.add('buttonVisible');
  //buttonTwo.classList.remove('buttonHidden');
}

button.addEventListener('click', headerOpenerAction);

function headerCloserAction() {
  console.log('Er nav synlig?');

  const headerList = document.querySelector('#headerList');
  console.log(headerList);

  headerList.classList.add('headerClose');
  headerList.classList.remove('headerOpen');

  button.classList.replace('buttoneHidden', 'buttonVisible');
  //button.classList.remove('buttonHidden');

  //buttonTwo.classList.add('buttonHidden');
  //buttonTwo.classList.remove('buttonVisible');
}

button.addEventListener('click', headerCloserAction);

//const closeCard = document.querySelector("#closeCard");

//function cardCloser() {
//  console.log("Er kortet synlig?");

//const projectCardOne = document.querySelector("#projectCardOne");
//console.log(projectCardOne);

//projectCardOne.classList.remove("projectCard");
//projectCardOne.classList.add("hidden");
//}

//closeCard.addEventListener("click", cardCloser);
