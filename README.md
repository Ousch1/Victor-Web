# 🎧 DJS.PLUS – Web para servicio de DJs

> Web para un servicio de DJs de Talavera de la Reina (🌐 [ver web en vivo](https://victor-web-umber.vercel.app)): presentación del equipo, eventos, playlists, blog y **formulario de reservas con API propia**.

## ✨ Funcionalidades

- **Landing** con secciones de inicio, nosotros, eventos, playlists, blog e Instagram.
- **Contenido renderizado dinámicamente** con JavaScript (eventos y publicaciones generados a partir de datos, con imagen de reserva si falta alguna foto).
- **Formulario de reservas** (nombre, email, tipo de evento, fecha y mensaje) que envía los datos a una **API REST en Express** con validación en el servidor.
- **Suscripción a newsletter** mediante su propio endpoint.
- Contacto directo por WhatsApp y enlaces a redes sociales.
- Diseño responsive con animaciones al hacer scroll.

## 🛠️ Tecnologías

- **Backend**: Node.js + Express (servidor de estáticos + API)
- **Frontend**: HTML5, CSS3 y JavaScript sin frameworks

## 🔌 API

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/contact` | Recibe una solicitud de reserva. Valida que haya nombre, email y mensaje. |
| `POST` | `/api/newsletter` | Registra un email en la newsletter. |

## 📂 Estructura

```
├── server.js          # Servidor Express y API
├── public/            # Web que se sirve en producción
│   ├── index.html
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/
├── docs/              # Informe del proyecto (PDF)
└── legacy/            # Primera versión de la web, guardada como referencia
```

## ▶️ Ejecutar en local

```bash
npm install
npm start      # http://localhost:3000
```

## 🗺️ Mejoras previstas

- Envío real de emails de reserva (Nodemailer o SendGrid).
- Guardar las reservas y suscripciones en una base de datos.

## 👤 Autor

**Oussama Abbassa** · [LinkedIn](https://www.linkedin.com/in/oussama-abbassa-292702380) · [GitHub](https://github.com/Ousch1)
