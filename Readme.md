
# ✅ **Lista de Tareas (To-Do App)**

## ✅ Descripción general

Esta es una aplicación web interactiva de **lista de tareas**, desarrollada con HTML, CSS y JavaScript. Permite a los usuarios **añadir, eliminar, completar y editar tareas**, manteniendo la información almacenada en el navegador mediante **LocalStorage**, lo que garantiza que las tareas se conserven incluso al cerrar o recargar la página.

La interfaz está organizada en dos paneles:

* **Panel izquierdo:** creación de tareas y botón de limpieza de completadas.
* **Panel derecho:** filtros, lista renderizada y mensaje de “sin tareas”.

---

## ✅ Características principales

### **1. Añadir tareas**

Los usuarios pueden ingresar un texto y pulsar **Enter** o el botón “Añadir”.
Cada tarea creada contiene:

* Id único
* Texto escrito
* Estado (`pendiente` o `completada`)
* Marca temporal de creación

### **2. Completar tareas**

Cada tarea tiene un botón para alternar su estado entre:

* ✅ Completada
* ☐ Pendiente

El estilo visual cambia automáticamente.

### **3. Editar tareas**

Un doble clic sobre el texto permite modificarlo mediante un campo de entrada.

### **4. Eliminar tareas**

Cada elemento incluye un botón de eliminación que remueve la tarea del arreglo y actualiza la interfaz.

### **5. Filtros de visualización**

La aplicación permite filtrar:

* Todas
* Pendientes
* Completadas

Cada filtro actualiza automáticamente el listado.

### **6. Contador dinámico**

Se muestra la cantidad de tareas pendientes en tiempo real.

### **7. Persistencia con LocalStorage**

Todas las tareas se guardan usando:

```js
localStorage.setItem("tareas:v1", JSON.stringify(tareas));
```

Al cargar la página, el estado se recupera desde la misma clave.
Esto asegura que las tareas **no se pierdan** al cerrar o recargar el navegador.

---

## ✅ Tecnologías utilizadas

* **HTML5** – estructura de la interfaz
* **CSS3** – estilos y diseño responsivo
* **JavaScript (ES6+)** – lógica, manipulación del DOM y persistencia
* **LocalStorage** – almacenamiento local del estado

---

## ✅ Estructura del proyecto

```
├── index.html      # Interfaz de usuario
├── styles.css      # Estilos de la aplicación
└── script.js       # Lógica y funcionalidad
```

---

## ✅ Requisitos de la actividad (cumplidos)

✔ Interfaz limpia y fácil de usar
✔ Añadir tareas
✔ Eliminar tareas
✔ Marcar tareas como completadas
✔ Editar tareas
✔ Persistencia con LocalStorage
✔ Implementado con HTML, CSS y JavaScript

---

## ✅ Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir `index.html` en el navegador.
3. Usar la aplicación sin necesidad de configuraciones adicionales.