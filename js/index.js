const cajita = document.getElementById("cajita");
async function users() {
        const peticion = await fetch("https://randomuser.me/api/")
        const respuesta = await peticion.json()

        const usuario = respuesta.results[0];

        cajita.innerHTML = "";

        const img = document.createElement("img");
        img.src = usuario.picture.large;
        img.height = 200
        

        const nombre = document.createElement("h2");
        nombre.textContent = usuario.name.first + " " + usuario.name.last;

        const correo = document.createElement("p");
        correo.textContent = usuario.email

        const país = document.createElement("p");
        país.textContent = usuario.location.country;

        cajita.appendChild(img)
        cajita.appendChild(nombre)
        cajita.appendChild(correo)
        cajita.appendChild(país)
        
    }

    users();

const boton = document.createElement("button");
boton.textContent = "Nuevo usuario";

document.body.appendChild(boton);

boton.addEventListener("click", users);