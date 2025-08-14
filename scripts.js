// scripts.js

// Definición de permisos por rol
const permissions = {
  admin: ['dashboard', 'vehiculos', 'conductores', 'cuentas', 'notificaciones', 'alertas', 'reportes'],
  conductor: ['dashboard', 'notificaciones', 'mi-vehiculo', 'mi-cuenta']
};

// Datos de ejemplo de usuarios (normalmente vendrían de un backend)
const sampleUsers = {
  admin: {
    username: 'admin',
    name: 'Admin User',
    role: 'admin',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  conductor: {
    username: 'conductor',
    name: 'Conductor User',
    role: 'conductor',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  }
};

// Estado de la aplicación
const appState = {
  currentView: 'dashboard',
  currentUserRole: 'admin', // Valor por defecto, se sobrescribe al cargar
  theme: 'light' // Tema fijo a claro
};

// Inicialización de la aplicación
document.addEventListener('DOMContentLoaded', function () {
  // Verificar si hay un usuario logueado
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));
  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  // Establecer el rol del usuario actual desde localStorage
  appState.currentUserRole = currentUser.role;

  // Inicializar eventos
  initializeEventListeners();

  // Actualizar la información del usuario en la UI
  updateUserInfo(currentUser);

  // Actualizar la UI según el rol
  updateUIForRole();

  // Mostrar la vista inicial
  const allowedViews = permissions[appState.currentUserRole];
  if (!allowedViews.includes(appState.currentView)) {
    // Si la vista actual no está permitida, redirigir a la primera permitida
    appState.currentView = allowedViews[0] || 'dashboard';
  }
  showView(appState.currentView);
  updateActiveNavItem(appState.currentView);
});

// Inicializa todos los event listeners
function initializeEventListeners() {
  // Toggle sidebar en móvil
  const sidebarToggle = document.getElementById('sidebarToggle');
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', toggleSidebar);
  }

  // Cerrar sidebar al hacer clic en el overlay
  const overlay = document.getElementById('overlay');
  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  // Event listeners para los items de navegación
  const navItems = document.querySelectorAll('.nav-item[data-view]');
  navItems.forEach(item => {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      const view = this.getAttribute('data-view');
      navigateToView(view);
    });
  });

  // Dropdown de notificaciones
  const notificationButton = document.getElementById('notificationButton');
  if (notificationButton) {
    notificationButton.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleNotificationDropdown();
    });
  }

  // Dropdown de usuario
  const userButton = document.getElementById('userButton');
  if (userButton) {
    userButton.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleUserDropdown();
    });
  }

  // Cerrar dropdowns al hacer clic fuera
  document.addEventListener('click', function () {
    closeAllDropdowns();
  });

  // Botón de cierre de sesión
  const logoutButton = document.getElementById('logoutButton');
  if (logoutButton) {
    logoutButton.addEventListener('click', function (e) {
      e.preventDefault();
      performLogout();
    });
  }
  // No se inicializa el listener para themeToggle ni roleToggle
}

// Funciones de navegación y vistas
function navigateToView(view) {
  appState.currentView = view;
  showView(view);
  updateActiveNavItem(view);
  closeSidebar(); // Cierra el sidebar en móvil al navegar
}

function showView(viewId) {
  // Ocultar todas las vistas
  const views = document.querySelectorAll('.view-content');
  views.forEach(view => {
    view.classList.add('hidden');
  });

  // Mostrar la vista solicitada
  const targetView = document.getElementById(`${viewId}-view`);
  if (targetView) {
    targetView.classList.remove('hidden');
  }

  // Actualizar el título de la página
  const titleMap = {
    'dashboard': 'Dashboard',
    'vehiculos': 'Vehículos',
    'conductores': 'Conductores',
    'cuentas': 'Cuentas',
    'notificaciones': 'Notificaciones',
    'alertas': 'Alertas',
    'reportes': 'Reportes',
    'mi-vehiculo': 'Mi Vehículo',
    'mi-cuenta': 'Mi Cuenta'
  };
  document.getElementById('currentPageTitle').textContent = titleMap[viewId] || 'DriveTrack';
}

function updateActiveNavItem(view) {
  // Remover clase activa de todos los items
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.classList.remove('active-nav-item');
    item.classList.add('nav-item');
    // Remover transformación
    item.style.transform = '';
  });

  // Agregar clase activa al item correspondiente
  const activeItem = document.querySelector(`.nav-item[data-view="${view}"]`);
  if (activeItem) {
    activeItem.classList.remove('nav-item');
    activeItem.classList.add('active-nav-item');
    // Aplicar transformación
    activeItem.style.transform = 'translateX(4px)';
  }
}

// Funciones de UI y dropdowns
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  sidebar.classList.toggle('active');
  if (overlay) {
    overlay.classList.toggle('active');
  }
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  if (sidebar) sidebar.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
}

function toggleNotificationDropdown() {
  const dropdown = document.getElementById('notificationDropdown');
  const userDropdown = document.getElementById('userDropdown');
  const badge = document.getElementById('notificationBadge');

  dropdown.classList.toggle('active');

  // Ocultar el badge cuando se abre el dropdown
  if (dropdown.classList.contains('active') && badge) {
    badge.style.display = 'none';
  }

  // Cerrar otro dropdown si está abierto
  if (userDropdown && userDropdown.classList.contains('active')) {
    userDropdown.classList.remove('active');
  }
}

function toggleUserDropdown() {
  const dropdown = document.getElementById('userDropdown');
  const notificationDropdown = document.getElementById('notificationDropdown');

  dropdown.classList.toggle('active');

  // Cerrar otro dropdown si está abierto
  if (notificationDropdown && notificationDropdown.classList.contains('active')) {
    notificationDropdown.classList.remove('active');
    // Mostrar el badge nuevamente si se cierra el dropdown de notificaciones
    const badge = document.getElementById('notificationBadge');
    if (badge) {
      badge.style.display = '';
    }
  }
}

function closeAllDropdowns() {
  const notificationDropdown = document.getElementById('notificationDropdown');
  const userDropdown = document.getElementById('userDropdown');
  const badge = document.getElementById('notificationBadge');

  if (notificationDropdown) notificationDropdown.classList.remove('active');
  if (userDropdown) userDropdown.classList.remove('active');

  // Mostrar el badge nuevamente si se cierra el dropdown de notificaciones
  if (badge) {
    badge.style.display = '';
  }
}

// Actualiza la UI según el rol del usuario (visibilidad del menú)
function updateUIForRole() {
  const allowedViews = permissions[appState.currentUserRole];
  const sectionVisibility = {
    'nav-section-principal': false,
    'nav-section-alertas': false,
    'nav-section-micuenta': false,
    'nav-section-reportes': false
  };

  document.querySelectorAll('nav [data-view]').forEach(item => {
    const view = item.getAttribute('data-view');
    if (allowedViews.includes(view)) {
      item.style.display = 'flex';
      // Determinar qué secciones deben mostrarse
      if (['dashboard', 'vehiculos', 'conductores', 'cuentas'].includes(view)) sectionVisibility['nav-section-principal'] = true;
      if (['notificaciones', 'alertas'].includes(view)) sectionVisibility['nav-section-alertas'] = true;
      if (['mi-vehiculo', 'mi-cuenta'].includes(view)) sectionVisibility['nav-section-micuenta'] = true;
      if (['reportes'].includes(view)) sectionVisibility['nav-section-reportes'] = true;
    } else {
      item.style.display = 'none';
    }
  });

  for (const sectionId in sectionVisibility) {
    const sectionEl = document.getElementById(sectionId);
    if (sectionEl) {
      sectionEl.style.display = sectionVisibility[sectionId] ? 'block' : 'none';
    }
  }

  // Mostrar/Ocultar elementos específicos del rol
  if (appState.currentUserRole === 'conductor') {
    document.body.classList.add('conductor-view');
    // Para conductor, mostrar solo Dashboard y Mi Cuenta si estaba en una vista no permitida
    if (!allowedViews.includes(appState.currentView)) {
      navigateToView('dashboard');
    }
  } else {
    document.body.classList.remove('conductor-view');
    // Para admin, mostrar el dashboard por defecto si estamos en una vista no permitida
    if (appState.currentView === 'mi-vehiculo' || appState.currentView === 'mi-cuenta') {
      navigateToView('dashboard');
    }
  }
}

// Actualiza la info del usuario en la barra de navegación
function updateUserInfo(user) {
  const userNameEl = document.getElementById('userName');
  const userAvatarEl = document.getElementById('userAvatar');
  if (userNameEl) userNameEl.textContent = user.name;
  if (userAvatarEl) {
    userAvatarEl.src = user.avatar;
    userAvatarEl.alt = user.name;
  }
}

// Función de cierre de sesión
function performLogout() {
  // Limpiar datos del usuario de localStorage
  localStorage.removeItem('currentUser');

  // Redirigir a la página de login
  window.location.href = 'login.html';
}