# LET - Sitio Web Estático

## 💊 Acerca del Proyecto

Este es un **Proof of Concept (PoC)** del sitio web estático para **LET**, empresa guatemalteca líder en distribución farmacéutica con presencia en los 6 países de Centroamérica. Convertido de PHP a HTML estático para ser compatible con **GitHub Pages**.

**LET** se especializa en la comercialización y distribución de productos farmacéuticos, cosméticos y afines, garantizando medicamentos de alta calidad con prontitud en el despacho desde 2004.

## 🚀 Características

- **HTML5 + CSS3 + JavaScript Puro**: Sin dependencias de servidor
- **Bootstrap 4**: Framework CSS responsivo con colores farmacéuticos personalizados
- **Colores Profesionales**: Azul farmacéutico (#1e40af) y verde salud (#059669)
- **Logo SVG Personalizado**: Con cruz médica y diseño profesional
- **Animaciones**: Animate.css para efectos visuales suaves
- **Carruseles**: Owl Carousel para productos y marcas farmacéuticas
- **Videos de Fondo**: HTML5 video backgrounds
- **Mapas**: Integración con Bing Maps
- **Chat**: Facebook Customer Chat integrado
- **Completamente Estático**: Compatible con GitHub Pages

## 🎨 Rebrand Implementado

### **Transformación Visual DNA → LET:**

| **Elemento** | **Antes (DNA)** | **Ahora (LET)** |
|-------------|-----------------|----------------------|
| **Color Principal** | 🧡 Naranja `#d35400` | 🔵 Azul Farmacéutico `#1e40af` |
| **Color Secundario** | ⚫ Negro `#2c3e50` | 🫧 Gris Moderno `#374151` |
| **Color Acento** | - | 💚 Verde Salud `#059669` |
| **Logo** | Text logo | 🏥 **SVG con cruz médica** |
| **Sector** | Nutrición Animal | 💊 **Distribución Farmacéutica** |

### **Logo Personalizado:**
- ✅ **Cruz médica verde** simbolizando salud y confianza
- ✅ **Texto "LETERAGO"** en gradiente azul profesional
- ✅ **Subtítulo** "Distribución Farmacéutica"
- ✅ **Formato SVG** escalable y de alta calidad

## 📁 Estructura del Proyecto

```
brand-new-l/
├── index.html              # Página principal LET
├── nosotros.html           # Historia empresa (desde 2004)
├── productos.html          # Servicios farmacéuticos
├── servicios.html          # Distribución y asesoría técnica
├── contacto.html           # Contacto LET oficial
├── producto/               # Páginas específicas de servicios
│   ├── pre-mezclas.html   # Distribución farmacéutica
│   ├── sales-minerales.html # Productos cosméticos
│   └── ingredientes.html  # Suplementos nutricionales
├── css/                    # Estilos CSS
│   ├── style.css          # Estilos principales (colores LET)
│   ├── products.css       # Estilos de productos farmacéuticos
│   └── vendor/            # Librerías CSS (Bootstrap, etc.)
├── js/                     # JavaScript
│   ├── app.js             # Funcionalidad principal
│   ├── home.js            # Específico para homepage
│   ├── product.js         # Específico para productos
│   └── vendor/            # Librerías JS (jQuery, Bootstrap, etc.)
├── img/                    # Imágenes, videos y logo LET
│   └── logo_farmaceutica.svg  # Logo SVG personalizado
├── fonts/                  # Fuentes personalizadas
└── README.md              # Este archivo
```

## 🛠️ Instalación y Uso

### Opción 1: Servidor Local Simple

```bash
# Opción A: Python (si tienes Python instalado)
cd brand-new-l
python -m http.server 8000

# Opción B: Node.js (si tienes Node.js instalado)
npx serve .

# Opción C: PHP (si tienes PHP instalado)
php -S localhost:8000
```

Luego abre tu navegador en `http://localhost:8000`

### Opción 2: Abrir Directamente

Simplemente abre el archivo `index.html` en tu navegador web.

### Opción 3: GitHub Pages

1. Sube esta carpeta a un repositorio de GitHub
2. Ve a Settings > Pages
3. Selecciona la rama y carpeta correspondiente
4. Tu sitio estará disponible en `https://tuusuario.github.io/tu-repositorio`

## 📄 Páginas Disponibles

### Páginas Principales
- **🏠 Home** (`index.html`): Página principal con servicios destacados de LET
- **🏢 Nosotros** (`nosotros.html`): Historia de LET desde 2004 en Centroamérica
- **💊 Productos** (`productos.html`): Catálogo de servicios farmacéuticos
- **🚚 Servicios** (`servicios.html`): Distribución farmacéutica y asesoría técnica
- **📞 Contacto** (`contacto.html`): Formulario de contacto con datos oficiales

### Páginas de Servicios Especializados
- **🏥 Distribución Farmacéutica** (`producto/pre-mezclas.html`)
- **💄 Productos Cosméticos** (`producto/sales-minerales.html`)
- **💊 Suplementos Nutricionales** (`producto/ingredientes.html`)

## 🎨 Librerías y Dependencias

### CSS
- **Bootstrap 4.5**: Framework responsivo con colores farmacéuticos personalizados
- **Animate.css**: Animaciones CSS suaves
- **Font Awesome 4.5**: Iconos médicos y farmacéuticos
- **Owl Carousel**: Carruseles responsivos para productos

### JavaScript
- **jQuery 3.x**: Manipulación DOM
- **Bootstrap JS**: Componentes interactivos
- **Owl Carousel**: Funcionalidad de carruseles
- **ArtPlayer**: Reproductor de video

### Fuentes
- **Google Fonts**: Bebas Neue, Roboto, Merriweather
- **Gilroy**: Fuente personalizada (archivos incluidos)

## 🔧 Características Técnicas

### Convertido de PHP a HTML
- ✅ Eliminación de toda lógica PHP
- ✅ Conversión de includes a HTML directo
- ✅ Formularios adaptados para funcionalidad estática
- ✅ Rutas ajustadas para navegación estática
- ✅ Cache busting estático implementado
- ✅ **Rebrand completo** de DNA a LET

### Funcionalidades Implementadas
- ✅ Navegación responsiva con colores farmacéuticos
- ✅ Videos de fondo autoplay
- ✅ Carruseles de productos farmacéuticos
- ✅ Formulario de contacto (frontend only con validación)
- ✅ Formulario de suscripción (frontend only)
- ✅ Mapa interactivo con Bing Maps
- ✅ Facebook Customer Chat
- ✅ Scroll to top button
- ✅ Animaciones al hacer scroll
- ✅ **Logo SVG responsivo** con cruz médica

### Limitaciones de la Versión Estática
- ❌ No hay procesamiento de formularios (backend requerido)
- ❌ No hay funcionalidad de suscripción real
- ❌ No hay sistema de gestión de contenido
- ❌ Los formularios muestran alertas en lugar de enviar datos

## 🏥 Información de LET

### **Datos de la Empresa:**
- **Fundación:** 2004
- **Cobertura:** 6 países de Centroamérica
- **Especialidad:** Distribución farmacéutica, cosméticos y productos afines
- **Sede:** Ciudad de Guatemala, Guatemala

### **Servicios Principales:**
- 🚚 **Distribución farmacéutica** de alta calidad
- 💊 **Comercialización** de medicamentos certificados
- 💄 **Productos cosméticos** y cuidado personal
- ⚡ **Despacho rápido** y servicio de excelencia
- 🌎 **Presencia regional** en Centroamérica

## 🚧 Desarrollo y Mejoras Futuras

### Para Implementar Backend:
1. **Formularios**: Agregar endpoints para procesar contacto y suscripciones
2. **Catálogo Digital**: Base de datos de productos farmacéuticos
3. **Portal Clientes**: Área privada para farmacias y distribuidores
4. **Tracking**: Sistema de seguimiento de pedidos
5. **SEO**: Meta tags dinámicos optimizados para sector farmacéutico
6. **Analytics**: Google Analytics integration

### Mejoras Técnicas:
1. **Performance**: Optimización de imágenes a WebP
2. **PWA**: Convertir a Progressive Web App
3. **Múltiples Idiomas**: Inglés para mercado centroamericano
4. **Testing**: Implementar testing automatizado
5. **Logo Real**: Reemplazar SVG por logo oficial de LET

## 📱 Compatibilidad

- ✅ **Navegadores Modernos**: Chrome, Firefox, Safari, Edge
- ✅ **Dispositivos Móviles**: Responsive design optimizado
- ✅ **Internet Explorer**: Soporte parcial (IE9+)
- ✅ **GitHub Pages**: Totalmente compatible
- ✅ **Colores Accesibles**: Contraste WCAG compliant

## 📞 Información de Contacto

**LET - Distribución Farmacéutica**
- 🌐 **Sitio Web:** [https://ejemplo-farmaceutica.com/](https://ejemplo-farmaceutica.com/)
- 📍 **Ubicación:** Ciudad de Guatemala, Guatemala
- ☎️ **Teléfono:** (+502) 2429-5700
- ✉️ **Email:** informacion@ejemplo-farmaceutica.com
- 🕒 **Horarios:** Lunes a Viernes: 07:00 a 17:00, Sábados: 08:00 a 12:00
- 📈 **Cobertura:** 6 países de Centroamérica

## 📊 Métricas del PoC

- ✅ **Rebrand Completo:** 100% DNA → LET
- ✅ **Páginas Convertidas:** 8 páginas completamente funcionales
- ✅ **Logo Personalizado:** SVG con cruz médica
- ✅ **Colores Farmacéuticos:** Azul profesional + verde salud
- ✅ **Información Real:** Datos oficiales de LET
- ✅ **Mobile-First:** Totalmente responsivo
- ✅ **GitHub Pages Ready:** Deployment inmediato

## 📝 Licencia

© 2024 LET - Distribución Farmacéutica en Centroamérica

---

**Nota**: Esta es una versión estática **Proof of Concept** para LET. Para funcionalidad completa de formularios, catálogo de productos y gestión de contenido, se requiere implementación de backend. El proyecto está listo para ser expandido según las necesidades específicas de LET.