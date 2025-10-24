console.log('Hello!');

const button = document.querySelector('#button');
console.log(button);

const buttonTwo = document.querySelector('#buttonTwo');
console.log(buttonTwo);

function headerOpenerAction() {
  console.log('Er nav usynlig?');

  const headerList = document.querySelector('#headerList');
  console.log(headerList);

  headerList.classList.add('headerOpen');
  headerList.classList.remove('headerClose');

  button.classList.add('buttonHidden');
  button.classList.remove('buttonVisible');

  buttonTwo.classList.add('buttonVisibleTwo');
  buttonTwo.classList.remove('buttonHidden');
}

button.addEventListener('click', headerOpenerAction);

function headerCloserAction() {
  console.log('Er nav synlig?');

  const headerList = document.querySelector('#headerList');
  console.log(headerList);

  headerList.classList.add('headerClose');
  headerList.classList.remove('headerOpen');

  button.classList.add('buttonVisible');
  button.classList.remove('buttonHidden');

  buttonTwo.classList.add('buttonHidden');
  buttonTwo.classList.remove('buttonVisibleTwo');
}

buttonTwo.addEventListener('click', headerCloserAction);

const buttonThree = document.querySelector('#buttonThree');
console.log(buttonThree);

const buttonFour = document.querySelector('#buttonFour');
console.log(buttonFour);

function headerOpenerActionMobile() {
  console.log('Er nav usynlig?');

  const headerListMobile = document.querySelector('#headerListMobile');
  console.log(headerList);

  headerListMobile.classList.add('headerOpen');
  headerListMobile.classList.remove('headerClose');

  buttonThree.classList.add('buttonHidden');
  buttonThree.classList.remove('buttonVisibleMobile');

  buttonFour.classList.add('buttonVisibleTwoMobile');
  buttonFour.classList.remove('buttonHidden');
}

buttonThree.addEventListener('click', headerOpenerActionMobile);

function headerCloserActionMobile() {
  console.log('Er nav synlig?');

  const headerListMobile = document.querySelector('#headerList');
  console.log(headerList);

  headerListMobile.classList.add('headerClose');
  headerListMobile.classList.remove('headerOpen');

  buttonThree.classList.add('buttonVisible');
  buttonThree.classList.remove('buttonHidden');

  buttonFour.classList.add('buttonHidden');
  buttonFour.classList.remove('buttonVisibleTwo');
}

buttonFour.addEventListener('click', headerCloserActionMobile);

//const closeCard = document.querySelector("#closeCard");

//function cardCloser() {
//  console.log("Er kortet synlig?");

//const projectCardOne = document.querySelector("#projectCardOne");
//console.log(projectCardOne);

//projectCardOne.classList.remove("projectCard");
//projectCardOne.classList.add("hidden");
//}

//closeCard.addEventListener("click", cardCloser);
