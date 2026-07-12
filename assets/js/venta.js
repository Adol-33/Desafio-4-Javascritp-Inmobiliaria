// Venta

const propiedadesVenta = [
  {
    nombre: "Lujoso edificio de la NASA",
    src: "assets/img/image-1.png",
    descripcion: "Increible Edif. con muchos cohetes y robots para los niños.",
    ubicacion: "En alguna parte de USA, Av. Apolo calle 13",
    habitaciones: 3,
    bano: 1,
    costo: "10.000",
    smoke: false, // No fumar
    pets: false, // No mascota
  },
  {
    nombre: "Torre de Agua",
    src: "assets/img/image-2.png",
    descripcion: "Acojedora torre de agua en Warner Bros.",
    ubicacion: "Holliwood, Estudios Warner calle 110",
    habitaciones: 1,
    bano: 1,
    costo: "3.000",
    smoke: true,
    pets: true,
  },
  {
    nombre: "Submarino con poco uso",
    src: "assets/img/image-3.png",
    descripcion: "Apodado por Julio Verne como el Nautilus.",
    ubicacion: "20 mil leguas de profundidad",
    habitaciones: 100,
    bano: 100,
    costo: "20.000",
    smoke: true,
    pets: false,
  },
  {
    nombre: "Castillo Hogwarts",
    src: "assets/img/image-4.png",
    descripcion: "Usado como escula de magia, se limpia solo.",
    ubicacion: "En algun lugar del mundo magico.",
    habitaciones: 200,
    bano: 100,
    costo: "30.000",
    smoke: true,
    pets: true,
  },
];

let html = "";

for (let propiedad of propiedadesVenta) {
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
