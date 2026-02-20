# 📍 Uso de APIs del Navegador

Proyecto demostrativo que explora el uso de **APIs nativas del navegador**: `Geolocation API` y `LocalStorage API`. Al hacer clic en un botón, la aplicación obtiene la ubicación del usuario e indica si los datos provienen directamente del GPS o de un caché local guardado previamente.

---

## 📁 Estructura del Proyecto

```
apis-navegador/
├── index.html   → Interfaz de usuario
├── app.js       → Lógica JavaScript (Geolocation + LocalStorage)
├── style.css    → Estilos visuales
└── README.md    → Este archivo
```

---

## 🚀 ¿Cómo ejecutar?

1. Descarga o clona los archivos del proyecto.
2. Abre `index.html` directamente en tu navegador (doble clic).
3. Haz clic en **"Obtener Ubicación"** y acepta el permiso de ubicación cuando el navegador lo solicite.

> ⚠️ El navegador pedirá permiso para acceder a tu ubicación. Debes aceptarlo para que funcione la primera vez.

---

## 🔧 Funcionalidades

| Botón | Acción |
|---|---|
| **Obtener Ubicación** | Consulta LocalStorage primero; si no hay datos, pide el GPS |
| **🗑️ Limpiar Cache** | Elimina los datos guardados en LocalStorage para reiniciar el flujo |

---

## 🧠 Flujo de la aplicación

```
[Click en "Obtener Ubicación"]
           ↓
¿Existe "miUbicacion" en LocalStorage?
        ↙           ↘
      SÍ              NO
       ↓               ↓
 Mostrar datos    Solicitar GPS al navegador
 en amarillo            ↓
 (💾 desde cache)  ¿Usuario acepta?
                    ↙        ↘
                  SÍ          NO
                   ↓           ↓
           Guardar en    Mostrar error
           LocalStorage
                ↓
          Mostrar datos
          en verde
          (📡 desde GPS)
```

---

## 🌐 APIs del Navegador utilizadas

### 📡 Geolocation API
Permite obtener la posición geográfica del dispositivo mediante GPS, WiFi o red móvil.

```javascript
navigator.geolocation.getCurrentPosition(
    function(posicion) {
        // éxito → posicion.coords.latitude / longitude
    },
    function(error) {
        // error → el usuario rechazó el permiso
    }
);
```

### 💾 LocalStorage API
Permite guardar datos en el navegador de forma persistente (sobrevive al cerrar la pestaña).

```javascript
localStorage.setItem("clave", valor)   // guardar
localStorage.getItem("clave")          // leer (null si no existe)
localStorage.removeItem("clave")       // eliminar
```

> ⚠️ LocalStorage solo almacena **texto**. Para guardar objetos se usa `JSON.stringify()` al guardar y `JSON.parse()` al leer.

---

## 🧩 Conceptos clave

| Concepto | Descripción |
|---|---|
| `Geolocation API` | API nativa del navegador para acceder al GPS del dispositivo |
| `LocalStorage` | Almacenamiento persistente clave-valor en el navegador |
| `JSON.stringify()` | Convierte un objeto JavaScript en texto (para poder guardarlo) |
| `JSON.parse()` | Convierte texto JSON de vuelta a un objeto JavaScript |
| `navigator` | Objeto global del navegador que da acceso a sus APIs internas |

---

## 🎨 Indicadores visuales

| Color | Significado |
|---|---|
| 🟢 Verde | La ubicación fue obtenida **directamente del GPS** |
| 🟡 Amarillo | La ubicación fue cargada **desde LocalStorage** (caché) |
| ❌ Rojo | Hubo un **error** al obtener la ubicación |

---

## 🔍 ¿Cómo verificar el LocalStorage?

Puedes ver los datos guardados directamente en el navegador:

1. Presiona `F12` para abrir las **DevTools**
2. Ve a la pestaña **Application** (Chrome) o **Storage** (Firefox)
3. En el menú izquierdo selecciona **Local Storage → tu archivo**
4. Ahí verás la clave `miUbicacion` con la latitud y longitud guardadas

---

## 🛠️ Tecnologías

- HTML5
- CSS3
- JavaScript ES6+
- Geolocation API (nativa del navegador)
- LocalStorage API (nativa del navegador)