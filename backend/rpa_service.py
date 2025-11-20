import time
from database import Database

class RPAService:
    def __init__(self):
        self.db = Database()
    
    def procesar_tramite_automatico(self, tramite_id):
        pasos = [
            {'nombre': 'Validar documentación', 'tiempo': 1.5},
            {'nombre': 'Verificar datos personales', 'tiempo': 1.0},
            {'nombre': 'Consultar base de datos municipal', 'tiempo': 2.0},
            {'nombre': 'Generar formulario oficial', 'tiempo': 1.5},
            {'nombre': 'Calcular costos y tasas', 'tiempo': 1.0},
            {'nombre': 'Asignar número de expediente', 'tiempo': 0.5},
            {'nombre': 'Enviar notificación', 'tiempo': 1.0}
        ]
        
        logs = []
        
        for paso in pasos:
            time.sleep(paso['tiempo'])
            
            estado = 'exitoso'
            detalle = f"{paso['nombre']} completado correctamente"
            
            self.db.insertar_rpa_log(tramite_id, paso['nombre'], estado, detalle)
            
            logs.append({
                'paso': paso['nombre'],
                'estado': estado,
                'detalle': detalle
            })
        
        self.db.actualizar_estado_tramite(tramite_id, 'procesado')
        
        return {
            'tramite_id': tramite_id,
            'estado': 'completado',
            'logs': logs
        }
    
    def procesar_lote_tramites(self, tramites_ids):
        resultados = []
        
        for tramite_id in tramites_ids:
            resultado = self.procesar_tramite_automatico(tramite_id)
            resultados.append(resultado)
        
        return {
            'total_procesados': len(resultados),
            'resultados': resultados
        }
