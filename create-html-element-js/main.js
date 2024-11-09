const mainContainer = document.getElementById("main-container");

// create section
const section = document.createElement("section");

// append the child
mainContainer.appendChild(section);

// create h1 element
const h1 = document.createElement("h1");

h1.innerText = "hello bangladesh";

section.appendChild(h1);

// create ul>li element

const ul = document.createElement("ul");
const li1 = document.createElement("li");
li1.innerText = "javascript";
ul.appendChild(li1);
const li2 = document.createElement("li");
li2.innerText = "html";
ul.appendChild(li2);
const li3 = document.createElement("li");
li3.innerText = "css";
ul.appendChild(li3);

section.appendChild(ul);

// another way add section and element

const section1 = document.createElement("section");

section1.innerHTML = `

<h1>Hello DOM</h1>
<ul>
<li>HTML</li>
<li>CSS</li>
<li>JavaScript</li>
</ul>

`;

mainContainer.appendChild(section1);

// style csss

const sectionColor = document.querySelectorAll("section");

for (const section of sectionColor) {
  section.style.backgroundColor = "lightblue";
  section.style.padding = "20px";
  section.style.marginBottom = "10px";
  section.style.borderRadius = "16px";
}
