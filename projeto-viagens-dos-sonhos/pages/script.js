const imagens = [
  "images/portugal1.jpeg",
  "images/suica.jpeg",
  "images/novaiorque.jpeg",
  "images/italia.jpg",
  "images/russia.jpeg",
];

let index = 0;

const imagem = document.getElementById("imagem");

function trocarImagem() {
  imagem.style.opacity = 0.4;

  setTimeout(() => {
    index++;

    if (index >= imagens.length) {
      index = 0;
    }

    imagem.src = imagens[index];

    imagem.onload = () => {
      imagem.style.opacity = 1;
    };
  }, 300);
}

setInterval(trocarImagem, 4000);
