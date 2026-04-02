document.getElementById("btnCambiar").addEventListener("click", () => {
    const nuevo = prompt("Nuevo mensaje:");
    if (nuevo) {
        document.getElementById("mensaje").textContent = nuevo;
    }
});