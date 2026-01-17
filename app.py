from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

# Datos del menú
menu_data = {
    "entradas": [
        {
            "id": 1,
            "nombre": "Wantán Frito",
            "descripcion": "Deliciosos wontons crujientes rellenos de cerdo y camarones, acompañados con salsa agridulce de tamarindo",
            "precio": "S/ 22",
            "imagen": "https://images.unsplash.com/photo-1595424265370-3e02d3e6c10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW0lMjBzdW0lMjBkdW1wbGluZ3N8ZW58MXx8fHwxNzY4NjU5MzE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 2,
            "nombre": "Chicharrón de Pollo",
            "descripcion": "Trozos de pollo marinado en especias orientales, fritos hasta quedar dorados y crujientes",
            "precio": "S/ 24",
            "imagen": "https://images.unsplash.com/photo-1695864529372-9c9901fcb66f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwcGVydXZpYW4lMjBmb29kfGVufDF8fHx8MTc2ODU3NTQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 3,
            "nombre": "Lumpia (2 unidades)",
            "descripcion": "Rollitos primavera rellenos de vegetales frescos y carne, servidos con salsa de soya dulce",
            "precio": "S/ 18",
            "imagen": "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        }
    ],
    "sopas": [
        {
            "id": 4,
            "nombre": "Sopa Wantán",
            "descripcion": "Caldo de pollo con wontons rellenos, col china, cebolla china y un toque de jengibre fresco",
            "precio": "S/ 20",
            "imagen": "https://images.unsplash.com/photo-1664337873053-840ea51d271d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b250b24lMjBzb3VwJTIwbm9vZGxlc3xlbnwxfHx8fDE3Njg2NTkzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 5,
            "nombre": "Sopa Min Pao",
            "descripcion": "Sopa especial con fideos, pollo, camarones, verduras y huevo en caldo concentrado",
            "precio": "S/ 26",
            "imagen": "https://images.unsplash.com/photo-1664337873053-840ea51d271d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b250b24lMjBzb3VwJTIwbm9vZGxlc3xlbnwxfHx8fDE3Njg2NTkzMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        }
    ],
    "arroces": [
        {
            "id": 6,
            "nombre": "Arroz Chaufa de Pollo",
            "descripcion": "Arroz frito al wok con pollo, huevo, cebolla china, kión y salsa de soya",
            "precio": "S/ 25",
            "imagen": "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 7,
            "nombre": "Arroz Chaufa Especial",
            "descripcion": "Arroz frito con pollo, carne de res, camarones, huevo y verduras al wok con especias orientales",
            "precio": "S/ 32",
            "imagen": "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 8,
            "nombre": "Arroz Chaufa de Mariscos",
            "descripcion": "Arroz frito con camarones, calamar, pulpo, huevo y verduras salteadas al wok",
            "precio": "S/ 35",
            "imagen": "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        }
    ],
    "tallarines": [
        {
            "id": 9,
            "nombre": "Tallarín Saltado de Pollo",
            "descripcion": "Fideos salteados al wok con pollo, cebolla, tomate, pimiento y cebolla china en salsa especial",
            "precio": "S/ 26",
            "imagen": "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 10,
            "nombre": "Tallarín Saltado de Carne",
            "descripcion": "Fideos salteados con carne de res, vegetales frescos y salsa de ostión al wok",
            "precio": "S/ 28",
            "imagen": "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 11,
            "nombre": "Tallarín Saltado Especial",
            "descripcion": "Fideos salteados con pollo, carne, camarones y vegetales en salsa agridulce de la casa",
            "precio": "S/ 34",
            "imagen": "https://images.unsplash.com/photo-1764178952758-8929084620b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGZ1c2lvbiUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY4NjU5MzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        }
    ],
    "especiales": [
        {
            "id": 12,
            "nombre": "Pollo Chi Jau Kay",
            "descripcion": "Pollo marinado en especias orientales, frito y bañado en salsa agridulce con vegetales",
            "precio": "S/ 30",
            "imagen": "https://images.unsplash.com/photo-1695864529372-9c9901fcb66f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGluZXNlJTIwcGVydXZpYW4lMjBmb29kfGVufDF8fHx8MTc2ODU3NTQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 13,
            "nombre": "Aeropuerto",
            "descripcion": "Combinación de arroz chaufa y tallarín saltado con pollo, carne o mariscos al estilo chifa",
            "precio": "S/ 36",
            "imagen": "https://images.unsplash.com/photo-1646340916384-9845d7686e2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbnxlbnwxfHx8fDE3Njg1NzYwMzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        },
        {
            "id": 14,
            "nombre": "Kam Lu Wantán",
            "descripcion": "Wontons fritos cubiertos con salsa agridulce, piña, vegetales y carnes variadas",
            "precio": "S/ 32",
            "imagen": "https://images.unsplash.com/photo-1595424265370-3e02d3e6c10c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW0lMjBzdW0lMjBkdW1wbGluZ3N8ZW58MXx8fHwxNzY4NjU5MzE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        }
    ]
}

@app.route('/')
def index():
    """Página principal del restaurante"""
    return render_template('index.html')

@app.route('/menu')
def menu():
    """Página del menú completo"""
    return render_template('menu.html', menu_data=menu_data)

@app.route('/admin') 
def admin():
    """Página del administrador"""
    return render_template('admin.html', menu_data=menu_data)

@app.route('/login') 
def login():
    """Página de inicio de sesión"""
    return render_template('login.html')

@app.route('/reserva') 
def reserva():
    """Página de reserva"""
    return render_template('reserva.html')

# MODIFICA ESTA RUTA:
@app.route('/confirmar-reserva', methods=['GET', 'POST']) 
def confirmar_reserva():
    """Maneja el envío del formulario y muestra la confirmación"""
    if request.method == 'POST':
        # Aquí es donde recibes los datos del formulario
        nombre = request.form.get('nombre')
        email = request.form.get('email')
        fecha = request.form.get('fecha')
        hora = request.form.get('hora')
        personas = request.form.get('personas')
        
        # En un proyecto real, aquí guardarías en la base de datos
        print(f"Nueva reserva: {nombre} para el {fecha} a las {hora}")
        
        # Pasamos los datos a la plantilla de confirmación
        return render_template('confirmar-reserva.html', datos={
            'nombre': nombre,
            'fecha': fecha,
            'hora': hora,
            'personas': personas
        })
    
    # Si alguien intenta entrar a /confirmar-reserva por URL sin llenar el formulario
    return redirect(url_for('reserva'))

if __name__ == '__main__':
    app.run(debug=True)


