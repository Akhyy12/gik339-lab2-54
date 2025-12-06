/* 4. UPPGIFT


Jag använde Ai för att bekräfta att metoden querySelector var ett godkänt val
för att uppfylla kraven för DOM-funktioner. 

*/

const checkbox = document.querySelector('.checkbox');

/*2. */ 

const textfields = document.getElementsByClassName('textfield');

/*3. */ 

const button = document.getElementsByTagName('button')[0];

/*4. */ 

const targetDiv = document.getElementById('targetDiv');

/*5. UPPGIFT 

Jag använde AI vid validering av logik och syntax för e.target och name-kontoll.
*/ 

function eventlyssnare(e) {
console.log('Target:', e.target);


const fieldName = e.target.name;


if (fieldName === 'content') {
targetDiv.innerHTML = e.target.value;
}
}



/*6. UPPGIFT 
AI användes för att förstå uppgiften och för att bekärfta efteråt om 
'input' var det bästa eventet här. Även för att förklara lite om input. 


*/ 

for (let i = 0; i < textfields.length; i++) {
textfields[i].addEventListener('input', eventlyssnare);
}

checkbox.addEventListener('change', function() {
const colorField = document.getElementById('color');
targetDiv.style.backgroundColor = colorField.value;
});


button.addEventListener('click', function() {
targetDiv.remove();
});