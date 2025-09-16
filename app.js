// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

const agregarAmigo = () => {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    if (!nombre) return alert('Ingrese un nombre válido.');
    amigos.push(nombre);
    input.value = '';
    mostrarLista();
};

const mostrarLista = () => {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = amigos.map(amigo => `<li>${amigo}</li>`).join('');
};

const sortearAmigo = () => {
    if (!amigos.length) return alert('No hay nombres para sortear.');
    const seleccionado = amigos[Math.floor(Math.random() * amigos.length)];
    document.getElementById('resultado').innerHTML = `<li>🎉 El amigo secreto es: <strong>${seleccionado}</strong></li>`;
};
