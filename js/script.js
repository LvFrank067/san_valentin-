const modal = document.getElementById("modal");
const content = document.getElementById("modalContent");

function abrirCarta(){
  content.innerHTML = `
    <img src="img/mocha5final.gif" class="carta-img">

    <p class="carta-texto">
Mi amor hay tantas cosas bonitas que quisiera decirte que no se como expresarme por que sin duda se que mereces
todo lo bonito de este mundo, estuve pensando en la vez que nos conocimos en cuando el destino sin saber 
hizo que conociera a una persona fantástica como lo eres tu, que sin pensarlo llegaste a mi vida a iluminarla con tu amor 
y con tu cariño, llegaste hacer mi angelito de la guardia, mi compañía, mi razón de ser ahorita no tenga palabras para agradecer 
tu hermosa compañía, me pone muy feliz al despertar dia a dia y saber que estoy con la persona que siempre soñé y que siempre quize en mi vida
tu eres lo mas hermoso que la vida me regalo, eres la persona la cual con un mensaje me hace feliz, unos segundos o unos minutos viéndote hacen que 
mis días se vuelvan mejores, te volviste la persona por la cual me motivo dia a dia la cual me inspira a ser mejor eres como un angelito que de la nada llego a 
mi camino y estoy tan agradecido soy el hombre tan afortunado por tener a una mujer tan espectacular como tu mi amor, no se que hice para merecer tu amor simplemente gracias por cada dia que estas a mi lado te amo no tienes idea, tu carita, tu sonrisa, tu voz, todo de ti es lo mejor de la vida, tu me enseñaste a ser una mejor persona, saber enfrentar mis problemas, llegaste a mi vida a darle un sentido mas que hat cosas bonitas en la vida esperándonos, mi vida sin ti no tiene sentido mi amor, soy el hombre mas feiz de este mundo, si el amor fuera un videojuego, tu serias ese nive imposible que nunca quiero terminar, pero que disfruto jugar todos los dias, prometo se tu compañero, tu mejor amigo, tu fan numero 1, y si la vida se pone en modo dificil, te recordare que contigo hasta los jefes finales se vencen cin una sonrisa....TE AMO MIAMOR
    </p>
  `;
  modal.style.display="flex";
}

function abrirTexto(texto){
  content.innerHTML = `<p>${texto}</p>`;
  modal.style.display="flex";
}

function abrirVideo(src){
  content.innerHTML = `<video controls style="width:100%"><source src="${src}"></video>`;
  modal.style.display="flex";
}

function abrirAudio(src){
  const ruta = encodeURI(src);

  content.innerHTML = `
    <audio controls autoplay style="width:100%">
      <source src="${ruta}" type="audio/mpeg">
    </audio>
  `;
  modal.style.display="flex";
}

function cerrarModal(){
  const audio = modal.querySelector("audio");
  const video = modal.querySelector("video");

  if(audio){
    audio.pause();
    audio.currentTime = 0;
  }

  if(video){
    video.pause();
    video.currentTime = 0;
  }

  modal.style.display = "none";
  content.innerHTML = "";
}


/* CONTADOR */
const inicio = new Date("2025-08-12T22:00:00");
const contador = document.getElementById("contador");

function actualizarContador(){
  const ahora = new Date();

  if (ahora < inicio) {
    contador.innerHTML = "Nuestra historia empieza muy pronto 💞";
    return;
  }

  let diff = Math.floor((ahora - inicio) / 1000);

  const segundos = diff % 60;
  diff = Math.floor(diff / 60);

  const minutos = diff % 60;
  diff = Math.floor(diff / 60);

  const horas = diff % 24;
  diff = Math.floor(diff / 24);

  const diasTotales = diff;

  const semanas = Math.floor(diasTotales / 7);
  const dias = diasTotales % 7;

  const meses = Math.floor(semanas / 4);
  const semanasRestantes = semanas % 4;

  const años = Math.floor(meses / 12);
  const mesesRestantes = meses % 12;

  contador.innerHTML = `
    <div class="linea">
      <span>${años}</span> años
      <span>${mesesRestantes}</span> meses
      <span>${semanasRestantes}</span> semanas
    </div>
    <div class="linea">
      <span>${dias}</span> días
      <span>${horas}</span> h
      <span>${minutos}</span> min
      <span>${segundos}</span> seg 💖
    </div>
  `;
}

actualizarContador();
setInterval(actualizarContador, 1000);

/*Audio mas texto */
function abrirAudioConTexto(src, texto){
  const ruta = encodeURI(src);

  content.innerHTML = `
    <p style="
      margin-bottom:15px;
      text-align:center;
      font-size:1.05rem;
      line-height:1.6;
    ">
      ${texto}
    </p>

    <audio controls autoplay style="width:100%">
      <source src="${ruta}" type="audio/mpeg">
    </audio>
  `;

  modal.style.display = "flex";
}
