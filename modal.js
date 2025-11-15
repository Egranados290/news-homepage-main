const modal = document.querySelector('.modal_menu');
const btnModal = document.querySelector('.btn_modal');
const closeModal = document.querySelector('.close_modal');

btnModal.addEventListener('click', () => {
    modal.classList.toggle('active');
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

//Detecta cuando cambi el tamaño de la ventana
const cerrar = window.matchMedia('(min-width: 1024px)');

function detectarCambio(e) {
    if (e.matches) {
        modal.classList.remove('active');
    }
}

cerrar.addEventListener('change', detectarCambio);
detectarCambio(cerrar);