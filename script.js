const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

/* Seleziono il container delle card */
const CardContainer = document.querySelector(".cardContainer")

/* Si crea una variabile di accumulo per l'output */
let cards = ""
/* Ciclo di ogni membro dell'array di oggetti */
for (i=0; i<teamMembers.length; i++) {
  /* Si estrae ogni oggetto */
  const member = teamMembers[i];
  console.log(member)

  /* Per ogni oggetto si crea una card che poi verrà aggiunta tramite innerHTML  e si aggiunge alla var di accumulo vuota*/

  cards += `
  <div class="cardMember d-flex justify-content-between col-4 m-1 col-sm-12 col-md-6 col-lg-4">
  <div class="box-img-card d-flex">
                        <img  src="${member.img}" alt="${member.img}">

                     </div>

                    <div class="infoMember p-2 text-light">
                        <h3>${member.name}</h3>
                        <h5>${member.role}</h4>
                        <span><a href="#">${member.email}</a></span>

                    </div>
                 </div>

  `
}

CardContainer.innerHTML = cards;