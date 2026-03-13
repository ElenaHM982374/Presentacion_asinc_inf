const UI = {
  lista: document.getElementById('listaProductos'),
  form: document.getElementById('formProducto'),
  buscador: document.getElementById('buscador'),
  filtro: document.getElementById('filtroCategoria'),
  spinner: document.getElementById('spinner'),
  mensaje: document.getElementById('mensaje'),
  btnCargar: document.getElementById('btnCargar'),
  sinResultados: document.getElementById('sinResultados')
};

let cacheProductos = [];

// Eventos
UI.btnCargar.addEventListener('click', fetchProductos);
UI.form.addEventListener('submit', handlePost);
[UI.buscador, UI.filtro].forEach(el => el.addEventListener('input', updateView));

async function fetchProductos() {
  setLoading(true);
  try {
    const res = await fetch('/api/productos');
    cacheProductos = await res.json();
    updateView();
    UI.mensaje.textContent = "Catálogo actualizado exitosamente";
  } catch (err) {
    UI.mensaje.textContent = "❌ Error al conectar con el servidor";
  } finally {
    setLoading(false);
  }
}

function updateView() {
  const query = UI.buscador.value.toLowerCase();
  const cat = UI.filtro.value;

  const filtrados = cacheProductos.filter(p => {
    return p.nombre.toLowerCase().includes(query) && 
           (cat === "" || p.categoria === cat);
  });

  renderCards(filtrados);
}

function renderCards(lista) {
  UI.lista.innerHTML = lista.map(p => `
    <article class="tarjeta">
      <span class="category-tag">${p.categoria}</span>
      <h3>${p.nombre}</h3>
      <p class="precio">$${p.precio.toLocaleString()}</p>
    </article>
  `).join('');

  UI.sinResultados.classList.toggle('oculto', lista.length > 0);
}

async function handlePost(e) {
  e.preventDefault();
  const submitBtn = UI.form.querySelector('button');
  
  const payload = {
    nombre: document.getElementById('nombre').value,
    precio: document.getElementById('precio').value,
    categoria: document.getElementById('categoria').value
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  try {
    const res = await fetch('/api/productos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error();
    
    const data = await res.json();
    cacheProductos.push(data.producto);
    updateView();
    UI.form.reset();
    UI.mensaje.textContent = "✅ ¡Producto añadido!";
  } catch (err) {
    alert("Hubo un error al guardar.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Guardar Producto";
  }
}

function setLoading(state) {
  UI.spinner.classList.toggle('oculto', !state);
  UI.btnCargar.disabled = state;
}