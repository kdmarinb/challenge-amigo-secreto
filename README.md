# Amigo Secreto

Una aplicación web interactiva que permite a los usuarios crear una lista de amigos y realizar un sorteo aleatorio para determinar quién será el "amigo secreto".

## Descripción

Esta aplicación permite a los usuarios:
- Agregar nombres de amigos a una lista
- Visualizar todos los nombres ingresados
- Realizar un sorteo aleatorio para seleccionar un amigo secreto
- Validar entradas para evitar campos vacíos o nombres duplicados

## Características

- **Interfaz intuitiva**: Diseño limpio y fácil de usar
- **Validación de entrada**: Previene la adición de nombres vacíos o duplicados
- **Sorteo aleatorio**: Utiliza algoritmos de JavaScript para garantizar una selección justa
- **Responsive**: Adaptable a diferentes tamaños de pantalla
- **Accesibilidad**: Incluye etiquetas ARIA para mejor navegación

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica de la aplicación
- **CSS3**: Estilos y diseño responsive con variables CSS
- **JavaScript ES6**: Lógica de la aplicación y manipulación del DOM
- **Google Fonts**: Tipografías Inter y Merriweather

## Estructura del Proyecto

```
amigo-secreto/
│
├── index.html          # Estructura HTML principal
├── style.css           # Estilos y diseño de la aplicación
├── app.js             # Lógica JavaScript
├── assets/            # Recursos gráficos
│   ├── amigo-secreto.png
│   └── play_circle_outline.png
└── README.md          # Documentación del proyecto
```

## Instalación y Uso

### Prerrequisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere instalación de dependencias adicionales

### Instrucciones de Uso

1. **Clonar o descargar el proyecto**
   ```bash
   git clone [URL-del-repositorio]
   cd amigo-secreto
   ```

2. **Abrir la aplicación**
   - Abrir el archivo `index.html` en cualquier navegador web moderno

3. **Usar la aplicación**
   - Escribir el nombre de un amigo en el campo de texto
   - Hacer clic en "Añadir" o presionar Enter para agregar el nombre a la lista
   - Repetir el proceso hasta agregar todos los amigos deseados
   - Hacer clic en "Sortear amigo" para seleccionar aleatoriamente un amigo secreto

## Funcionalidades Detalladas

### Agregar Amigos
- Los usuarios pueden escribir nombres en el campo de texto
- Validación automática para prevenir entradas vacías
- Prevención de nombres duplicados
- Limpieza automática del campo después de cada adición

### Lista de Amigos
- Visualización en tiempo real de todos los nombres agregados
- Lista accesible con etiquetas ARIA apropiadas

### Sorteo Aleatorio
- Selección completamente aleatoria usando `Math.random()`
- Validación para asegurar que existen amigos en la lista antes del sorteo
- Resultado destacado visualmente en color verde

### Experiencia de Usuario
- Interfaz responsive que se adapta a dispositivos móviles
- Navegación por teclado (Enter para agregar amigos)
- Mensajes de error claros y útiles
- Enfoque automático en el campo de entrada

## Algoritmo de Sorteo

El sorteo utiliza la función `Math.random()` de JavaScript combinada con `Math.floor()` para generar un índice aleatorio:

```javascript
const indiceAleatorio = Math.floor(Math.random() * amigos.length);
const amigoSorteado = amigos[indiceAleatorio];
```

Este método garantiza que cada nombre en la lista tiene la misma probabilidad de ser seleccionado.

## Personalización

### Colores
Los colores pueden modificarse editando las variables CSS en `style.css`:

```css
:root {
    --color-primary: #4B69FD;
    --color-secondary: #FFF9EB;
    --color-button: #fe652b;
    /* ... más variables */
}
```

### Estilos
Los estilos están organizados por secciones y pueden modificarse fácilmente en `style.css`.

## Compatibilidad

- **Navegadores modernos**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **Dispositivos**: Desktop, tablet y móvil
- **JavaScript**: ES6+ requerido

## Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork del proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit de tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver archivo `LICENSE` para más detalles.

## Autor

Desarrollado como parte de un desafío de programación para fortalecer habilidades en lógica de programación y manipulación del DOM.

## Mejoras Futuras

- [ ] Opción para remover amigos de la lista individualmente
- [ ] Guardado local de listas usando localStorage
- [ ] Historial de sorteos realizados
- [ ] Exportar lista de amigos en formato de texto
- [ ] Animaciones en el sorteo para mejor experiencia visual
- [ ] Modo oscuro/claro
- [ ] Múltiples listas de amigos