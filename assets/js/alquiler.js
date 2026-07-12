// Alquiler

const propiedadesAlquiler = [
  {
    nombre: "Habitacion",
    src: "https://info.inmobilia.mx/hs-fs/hubfs/Inmobilia/humana-tulum/landing-page-feb19/renders/Humana-Departamentos-De-Lujo-Tulum-5.jpg?width=9600&name=Humana-Departamentos-De-Lujo-Tulum-5.jpg",
    descripcion: "Penthouse en hotel de lujo ",
    ubicacion: "Talum, Mexico, calle chipultepeca 1133",
    habitaciones: 1,
    bano: "1",
    costo: "1.000",
    smoke: true,
    pets: false,
  },
  {
    nombre: "Airbnb",
    src: "https://th.bing.com/th?id=OIF.2Mz8No7k2052KB3%2f2Yb7hg&r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    descripcion: "Casa en Alaska, aire fresco en espacios libres",
    ubicacion: "Alaska, Av. Frozeen, calle: wallstreeth",
    habitaciones: 5,
    bano: "5",
    costo: "800",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Hogar",
    src: "https://cdn.aarp.net/content/dam/aarp/travel/international/2019/08/1140-homes-in-greenland-esp.jpg",
    descripcion: "Casa en greenland, con hermoso paisajes",
    ubicacion: "Groenlandia, greenland - Av. GreenAll",
    habitaciones: 3,
    bano: "2",
    costo: "600",
    smoke: false,
    pets: true,
  },
  {
    nombre: "Townhouse espacioso",
    src: "https://www.apartmentguide.com/blog/wp-content/uploads/2019/12/townhomes_hero.jpg",
    descripcion: "TownHouse, todas las comodidades y servicio a la habitacion",
    ubicacion: "New jerse, Av. Central Park, streth: Rossell",
    habitaciones: 4,
    bano: "2",
    costo: "900",
    smoke: false,
    pets: false,
  },
];

let html = "";

for (let propiedad of propiedadesAlquiler) {
  let fumar = "";
  let res = "";
  if (propiedad.smoke === true) {
    fumar += '<i class="fas fa-smoking"></i> Permitido fumar';
    res = "success";
  } else {
    fumar += '<i class="fas fa-smoking-ban"></i> No se permite fumar';
    res = "danger";
  }
  let pets = "";
  let petsRes = "";
  if (propiedad.pets === true) {
    pets = '<i class="fas fa-paw"></i> Mascotas permitidas';
    petsRes = "success";
  } else {
    pets = '<i class="fa-solid fa-ban"></i> No se permiten mascotas';
    petsRes = "danger";
  }
  html += `
    <div class="col-md-4 mb-4">
        <div class="card">
            <img
                src="${propiedad.src}"
                class="card-img-top"
                alt="Imagen del departamento"/>
            <div class="card-body">
                <h5 class="card-title">${propiedad.nombre}</h5>
                <p class="card-text"> ${propiedad.descripcion} </p>
                <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion} </p>
                <p>
                <i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
                <i class="fas fa-bath"></i> ${propiedad.bano} Baños
                </p>
                <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo} </p>
                <p class="text-${res}">
                    ${fumar}
                </p>
                <p class="text-${petsRes}">${pets}</p>
            </div>
        </div>
    </div>`;
}

const $entrada = document.querySelector(".row");
$entrada.insertAdjacentHTML("beforeend", html);
