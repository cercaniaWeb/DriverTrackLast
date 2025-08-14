DriverTrack - Gestión de Flotillas (Versión Frontend)

DriverTrack es un sistema web para administrar flotillas de vehículos para servicios de transporte (Uber/Didi). Esta versión frontend demuestra todas las funcionalidades clave usando el almacenamiento local del navegador para simular una base de datos.
Características Implementadas
1. Sistema de Autenticación y Roles

    Pantalla de login funcional

    Tres tipos de roles: Conductor, Administrador, Admin Root

    Datos de ejemplo pre-cargados

    Redirección según rol

2. Dashboard Personalizado

    Para Conductores:

        Resumen de cuenta semanal

        Próximos mantenimientos

        Notificaciones importantes

    Para Administradores:

        Vista general de la flotilla

        Alertas de mantenimiento

        Deducciones pendientes

3. Gestión de Vehículos

    Registro completo de vehículos:

        Fotografía

        Datos técnicos (placa, modelo, año)

        Información de seguro

        Fianza y renta semanal

    Asignación de vehículos a conductores

    Historial de mantenimientos

4. Cuentas Semanales

    Sistema de corte semanal simulado

    Desglose de ingresos y gastos

    Solicitud de deducciones con comprobantes

    Aprobación/rechazo de solicitudes

    Seguimiento de adeudos

5. Mantenimientos Programados

    Registro de servicios:

        Cambio de aceite

        Revisión de frenos

        Verificaciones

    Alertas por kilometraje o fecha

    Integración con calendario (simulada)

6. Mesa de Soluciones

    Sistema de tickets para reportar problemas

    Estados: Abierto, En proceso, Resuelto

    Recordatorios programables

    Comunicación entre conductor y administrador

7. Reportes y Exportación

    Generación de reportes:

        Cuentas semanales

        Historial de vehículos

        Rendimiento de conductores

    Exportación a:

        PDF (simulado)

        Excel (simulado)

        Imagen

Cómo Usar Esta Versión Frontend
Datos de Prueba Pre-cargados

Usuarios:

    Conductor:

        Email: conductor@test.com

        Password: pass123

    Administrador:

        Email: admin@test.com

        Password: pass123

    Admin Root:

        Email: root@test.com

        Password: pass123

Estructura de Archivos
text

drivertrack-frontend/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos principales
├── js/
│   ├── app.js          # Lógica principal
│   ├── auth.js         # Autenticación
│   ├── vehicles.js     # Gestión de vehículos
│   ├── accounts.js     # Cuentas semanales
│   └── storage.js      # Simulación de base de datos
├── images/             # Assets visuales
└── README.md           # Este archivo

Tecnologías Utilizadas

    HTML5

    CSS3 (Flexbox, Grid)

    JavaScript Vanilla

    LocalStorage (para simular base de datos)

    Chart.js (para gráficos simulados)

    PDFMake (para generación simulada de PDFs)

DriverTrack - Gestión de Flotillas (Versión Frontend)

https://./screenshot.png

DriverTrack es un sistema web para administrar flotillas de vehículos para servicios de transporte (Uber/Didi). Esta versión frontend demuestra todas las funcionalidades clave usando el almacenamiento local del navegador para simular una base de datos.
Características Implementadas
1. Sistema de Autenticación y Roles

    Pantalla de login funcional

    Tres tipos de roles: Conductor, Administrador, Admin Root

    Datos de ejemplo pre-cargados

    Redirección según rol

2. Dashboard Personalizado

    Para Conductores:

        Resumen de cuenta semanal

        Próximos mantenimientos

        Notificaciones importantes

    Para Administradores:

        Vista general de la flotilla

        Alertas de mantenimiento

        Deducciones pendientes

3. Gestión de Vehículos

    Registro completo de vehículos:

        Fotografía

        Datos técnicos (placa, modelo, año)

        Información de seguro

        Fianza y renta semanal

    Asignación de vehículos a conductores

    Historial de mantenimientos

4. Cuentas Semanales

    Sistema de corte semanal simulado

    Desglose de ingresos y gastos

    Solicitud de deducciones con comprobantes

    Aprobación/rechazo de solicitudes

    Seguimiento de adeudos

5. Mantenimientos Programados

    Registro de servicios:

        Cambio de aceite

        Revisión de frenos

        Verificaciones

    Alertas por kilometraje o fecha

    Integración con calendario (simulada)

6. Mesa de Soluciones

    Sistema de tickets para reportar problemas

    Estados: Abierto, En proceso, Resuelto

    Recordatorios programables

    Comunicación entre conductor y administrador

7. Reportes y Exportación

    Generación de reportes:

        Cuentas semanales

        Historial de vehículos

        Rendimiento de conductores

    Exportación a:

        PDF (simulado)

        Excel (simulado)

        Imagen

Cómo Usar Esta Versión Frontend
Datos de Prueba Pre-cargados

Usuarios:

    Conductor:

        Email: conductor@test.com

        Password: pass123

    Administrador:

        Email: admin@test.com

        Password: pass123

    Admin Root:

        Email: root@test.com

        Password: pass123

Estructura de Archivos
text

drivertrack-frontend/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos principales
├── js/
│   ├── app.js          # Lógica principal
│   ├── auth.js         # Autenticación
│   ├── vehicles.js     # Gestión de vehículos
│   ├── accounts.js     # Cuentas semanales
│   └── storage.js      # Simulación de base de datos
├── images/             # Assets visuales
└── README.md           # Este archivo

Tecnologías Utilizadas

    HTML5

    CSS3 (Flexbox, Grid)

    JavaScript Vanilla

    LocalStorage (para simular base de datos)

    Chart.js (para gráficos simulados)

    PDFMake (para generación simulada de PDFs)

Esta es la idea principal y con proyeccion a mejoras 
