document.addEventListener('DOMContentLoaded', () => {

// ==========================================
  // 1. LÓGICA DEL ACORDEÓN EN EL SIDEBAR
  // ==========================================
  const sectionHeaders = document.querySelectorAll('.sidebar .nav-h1');

  // Función para mostrar/ocultar subsecciones
  function toggleChildren(header, show) {
    let nextEl = header.nextElementSibling;
    while (nextEl && !nextEl.classList.contains('nav-h1')) {
      if (nextEl.classList.contains('nav-h2') || nextEl.classList.contains('nav-h3')) {
        nextEl.style.display = show ? 'block' : 'none';
      }
      nextEl = nextEl.nextElementSibling;
    }
  }

  sectionHeaders.forEach(header => {
    // 1. Comprobar si hay subíndices antes del siguiente h1
    let hasChildren = false;
    let nextEl = header.nextElementSibling;
    
    while (nextEl && !nextEl.classList.contains('nav-h1')) {
      if (nextEl.classList.contains('nav-h2') || nextEl.classList.contains('nav-h3')) {
        hasChildren = true;
        break; // Encontramos al menos un hijo, dejamos de buscar
      }
      nextEl = nextEl.nextElementSibling;
    }

    // 2. Si tiene hijos, habilitamos el acordeón y la flecha
    if (hasChildren) {
      header.classList.add('has-children');
      
      header.addEventListener('click', (e) => {
        const isOpen = header.classList.contains('active-folder');

        // OPCIONAL: Descomenta esto para cerrar los demás al abrir uno
        // sectionHeaders.forEach(h => {
        //   h.classList.remove('active-folder');
        //   toggleChildren(h, false);
        // });

        header.classList.toggle('active-folder', !isOpen);
        toggleChildren(header, !isOpen);
      });
    } else {
      // Si no tiene hijos, le quitamos el cursor de "clic" para que el usuario sepa que no hace nada
      header.style.cursor = 'default';
    }
  });
  // ==========================================
  // 2. HIGHLIGHT DE CÓDIGO (PRISM.JS)
  // ==========================================
  document.querySelectorAll('pre code').forEach(el => {
    // Si no tiene clase language-plsql o language-sql, le forzamos sql por defecto
    if (!el.classList.contains('language-plsql') && !el.classList.contains('language-sql')) {
      el.classList.add('language-sql');
    }
    // Aseguramos que Prism resalte la sintaxis
    if (window.Prism) {
      Prism.highlightElement(el);
    }
  });

  // ==========================================
  // 3. BARRA DE PROGRESO Y BOTÓN "VOLVER ARRIBA"
  // ==========================================
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    
    const pb = document.getElementById('progressBar');
    if (pb) pb.style.width = pct + '%';
    
    const toTop = document.getElementById('toTop');
    if (toTop) toTop.classList.toggle('show', h.scrollTop > 400);
  });

  // ==========================================
  // 4. MENÚ MÓVIL Y OVERLAY
  // ==========================================
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const hamburger = document.querySelector('.hamburger');

  // Asegurar que la función toggleSidebar sea accesible globalmente (para el botón del HTML)
  window.toggleSidebar = function() {
    if (sidebar) sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('show');
  };

  // Cierra el sidebar al hacer click en un enlace (solo en móvil)
  document.querySelectorAll('#sidebar a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('show');
      }
    });
  });

  // ==========================================
  // 5. BUSCADOR EN TIEMPO REAL
  // ==========================================
  window.handleSearch = function(q) {
    q = q.trim().toLowerCase();
    
    // Limpiar resaltados anteriores
    document.querySelectorAll('.highlight-search').forEach(el => {
      el.replaceWith(el.textContent);
    });
    
    if (q.length < 2) return;
    
    const content = document.getElementById('content');
    if (!content) return;
    
    const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
    let first = null;
    
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.tagName === 'SCRIPT' || node.parentElement.tagName === 'STYLE') continue;
      
      const idx = node.nodeValue.toLowerCase().indexOf(q);
      if (idx !== -1 && !first) {
        first = node.parentElement;
        first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        break;
      }
    }
  };

});