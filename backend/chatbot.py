import re
from database import Database

class ChatBot:
    def __init__(self):
        self.db = Database()
        self.contextos = {}
        self.tipos_tramites = [
            'Licencia de Construcción',
            'Cédula de Identidad',
            'Acta de Nacimiento',
            'Permiso de Comercio',
            'Pago de Impuestos',
            'Servicio de Agua',
            'Servicio de Luz',
            'Recolección de Basura'
        ]
    
    def procesar_mensaje(self, mensaje, sesion_id):
        mensaje = mensaje.strip()
        
        if sesion_id not in self.contextos:
            self.contextos[sesion_id] = {'paso': 0, 'datos': {}}
        
        contexto = self.contextos[sesion_id]
        
        if contexto['paso'] == 0:
            respuesta = self._paso_bienvenida()
            contexto['paso'] = 1
        elif contexto['paso'] == 1:
            respuesta = self._paso_tipo_tramite(mensaje, contexto)
        elif contexto['paso'] == 2:
            respuesta = self._paso_nombre(mensaje, contexto)
        elif contexto['paso'] == 3:
            respuesta = self._paso_email(mensaje, contexto)
        elif contexto['paso'] == 4:
            respuesta = self._paso_telefono(mensaje, contexto)
        else:
            respuesta = "Por favor inicia una nueva conversación."
            contexto['paso'] = 0
        
        self.db.insertar_conversacion(mensaje, respuesta)
        return respuesta
    
    def _paso_bienvenida(self):
        tramites_lista = '\n'.join([f"{i+1}. {t}" for i, t in enumerate(self.tipos_tramites)])
        return f"¡Bienvenido al Sistema de Trámites Municipales! 🏛️\n\n¿Qué tipo de trámite deseas realizar?\n\n{tramites_lista}\n\nPor favor, escribe el número o nombre del trámite."
    
    def _paso_tipo_tramite(self, mensaje, contexto):
        mensaje_lower = mensaje.lower()
        tipo_seleccionado = None
        
        if mensaje.isdigit():
            num = int(mensaje)
            if 1 <= num <= len(self.tipos_tramites):
                tipo_seleccionado = self.tipos_tramites[num - 1]
        else:
            for tipo in self.tipos_tramites:
                if tipo.lower() in mensaje_lower:
                    tipo_seleccionado = tipo
                    break
        
        if tipo_seleccionado:
            contexto['datos']['tipo'] = tipo_seleccionado
            contexto['paso'] = 2
            return f"Perfecto, has seleccionado: {tipo_seleccionado}\n\n¿Cuál es tu nombre completo?"
        else:
            return "No entendí el tipo de trámite. Por favor, escribe el número (1-8) o el nombre del trámite que deseas realizar."
    
    def _paso_nombre(self, mensaje, contexto):
        if len(mensaje) < 3:
            return "Por favor, ingresa tu nombre completo."
        
        contexto['datos']['nombre'] = mensaje
        contexto['paso'] = 3
        return "Gracias. Ahora, ¿cuál es tu correo electrónico?"
    
    def _paso_email(self, mensaje, contexto):
        if not self._validar_email(mensaje):
            return "El correo electrónico no es válido. Por favor, ingresa un correo válido (ejemplo: usuario@email.com)"
        
        contexto['datos']['email'] = mensaje
        contexto['paso'] = 4
        return "¿Cuál es tu número de teléfono?"
    
    def _paso_telefono(self, mensaje, contexto):
        contexto['datos']['telefono'] = mensaje
        
        tramite_id = self.db.insertar_tramite(
            contexto['datos']['tipo'],
            contexto['datos']['nombre'],
            contexto['datos']['email'],
            contexto['datos']['telefono']
        )
        
        contexto['paso'] = 0
        contexto['datos'] = {}
        
        return f"¡Trámite registrado exitosamente! ✅\n\nNúmero de trámite: {tramite_id}\nTipo: {contexto['datos'].get('tipo', 'N/A')}\n\nRecibirás un correo de confirmación. Puedes iniciar un nuevo trámite cuando desees."
    
    def _validar_email(self, email):
        patron = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return re.match(patron, email) is not None
