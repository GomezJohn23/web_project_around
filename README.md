# Around The U.S.

Proyecto web interactivo que permite a los usuarios ver, agregar y gestionar tarjetas de lugares alrededor del mundo. Incluye funcionalidades como editar perfil, agregar nuevas tarjetas, marcar como favorito y ver imágenes ampliadas en modales.

## Tecnologías utilizadas

- HTML5 
- CSS3 
- JavaScript
- TypeScript 
- Programación Orientada a Objetos - Clases y herencia para encapsulación y reutilización de código

## Características

- Editar información del perfil
- Agregar nuevas tarjetas
- Eliminar tarjetas
- Marcar tarjetas como favoritas
- Ver imágenes ampliadas
- Validación de formularios
- Popups modales interactivos

## Estructura del proyecto

```
src/
├── index.ts              # Punto de entrada principal
├── Card.ts               # Clase para crear tarjetas individuales
├── Section.ts            # Clase para renderizar listas de elementos
├── FormValidator.ts      # Clase para validación de formularios
├── Popup.ts              # Clase base para popups
├── PopupWithImage.ts     # Popup especializado para imágenes
├── PopupWithForm.ts      # Popup especializado para formularios
├── UserInfo.ts           # Clase para gestionar información del usuario
├── validate.js           # Funciones de validación (legacy)
└── utils/
    └── constants.ts      # Configuración y constantes

public/
├── index.html            # HTML compilado
├── *.js                  # Archivos compilados desde TypeScript
├── blocks/               # Estilos CSS
├── pages/                # CSS de páginas
├── images/               # Recursos de imagen
└── vendor/               # Fuentes y librerías externas
```
