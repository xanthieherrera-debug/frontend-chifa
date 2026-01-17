# Chifa Restaurant - Flask Application

Aplicación web para un restaurante chifa desarrollada con Flask y Tailwind CSS.

## Estructura del Proyecto

```
chifa-restaurant/
├── app.py                  # Aplicación principal Flask
├── requirements.txt        # Dependencias Python
├── templates/             
│   ├── base.html          # Template base con navegación
│   ├── index.html         # Página principal
│   └── menu.html          # Página del menú completo
└── README.md
```

## Instalación

1. **Clonar o descargar el proyecto**

2. **Crear un entorno virtual (recomendado)**
```bash
python -m venv venv

# En Windows
venv\Scripts\activate

# En macOS/Linux
source venv/bin/activate
```

3. **Instalar las dependencias**
```bash
pip install -r requirements.txt
```

## Ejecutar la Aplicación

```bash
python app.py
```

La aplicación estará disponible en: `http://127.0.0.1:5000`

## Rutas Disponibles

- `/` - Página principal del restaurante
- `/menu` - Página del menú completo con todas las categorías

## Características

- **Página Principal**: Hero section, sección sobre el restaurante, platos destacados y contacto
- **Menú Completo**: Organizado por categorías (Entradas, Sopas, Arroces, Tallarines, Platos Especiales)
- **Diseño Responsive**: Adaptado para dispositivos móviles, tablets y desktop
- **Navegación**: Menú de navegación fijo con versión móvil
- **Estilizado**: Utiliza Tailwind CSS vía CDN

## Personalización

### Modificar los Platos del Menú

Edita el diccionario `menu_data` en `app.py`:

```python
menu_data = {
    "entradas": [...],
    "sopas": [...],
    # etc.
}
```

Cada plato tiene la siguiente estructura:
```python
{
    "id": 1,
    "nombre": "Nombre del plato",
    "descripcion": "Descripción detallada",
    "precio": "S/ 25",
    "imagen": "URL de la imagen"
}
```

### Modificar Estilos

Los estilos están en el `<style>` tag dentro de `templates/base.html`. 
Puedes personalizarlos o agregar CSS adicional.

## Tecnologías Utilizadas

- **Backend**: Python 3.x con Flask
- **Frontend**: HTML5, Tailwind CSS (CDN)
- **Template Engine**: Jinja2 (incluido con Flask)

## Notas

- Las imágenes se cargan desde Unsplash
- El modo debug está activado por defecto (desactivar en producción)
- Para producción, usar un servidor WSGI como Gunicorn o uWSGI

## Producción

Para desplegar en producción:

1. Cambiar `debug=False` en `app.py`
2. Usar un servidor WSGI:
```bash
pip install gunicorn
gunicorn app:app
```

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.
