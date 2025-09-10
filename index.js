// Seleccionar todos los inputs con clase "trap"
const trapInputs = document.querySelectorAll('.trap');

console.log(trapInputs);

//  listener para el evento 'keydown' a cada input atrapado
trapInputs.forEach(input => {
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault(); // Bloquea la tabulación
      
    }
  });
});
