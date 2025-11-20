import sqlite3
import os
from datetime import datetime

class Database:
    def __init__(self):
        os.makedirs('data', exist_ok=True)
        self.db_path = 'data/tramites.db'
        self.init_db()
    
    def init_db(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS tramites (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                tipo TEXT NOT NULL,
                nombre TEXT NOT NULL,
                email TEXT NOT NULL,
                telefono TEXT,
                estado TEXT DEFAULT 'pendiente',
                fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS conversaciones (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                mensaje TEXT NOT NULL,
                respuesta TEXT NOT NULL,
                fecha DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS rpa_logs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                tramite_id INTEGER,
                paso TEXT NOT NULL,
                estado TEXT NOT NULL,
                detalle TEXT,
                fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (tramite_id) REFERENCES tramites (id)
            )
        ''')
        
        conn.commit()
        conn.close()
    
    def insertar_tramite(self, tipo, nombre, email, telefono):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO tramites (tipo, nombre, email, telefono)
            VALUES (?, ?, ?, ?)
        ''', (tipo, nombre, email, telefono))
        tramite_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return tramite_id
    
    def insertar_conversacion(self, mensaje, respuesta):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO conversaciones (mensaje, respuesta)
            VALUES (?, ?)
        ''', (mensaje, respuesta))
        conn.commit()
        conn.close()
    
    def insertar_rpa_log(self, tramite_id, paso, estado, detalle):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO rpa_logs (tramite_id, paso, estado, detalle)
            VALUES (?, ?, ?, ?)
        ''', (tramite_id, paso, estado, detalle))
        conn.commit()
        conn.close()
    
    def actualizar_estado_tramite(self, tramite_id, estado):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('''
            UPDATE tramites SET estado = ? WHERE id = ?
        ''', (estado, tramite_id))
        conn.commit()
        conn.close()
    
    def obtener_estadisticas(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('SELECT COUNT(*) FROM tramites')
        total_tramites = cursor.fetchone()[0]
        
        cursor.execute('SELECT COUNT(*) FROM conversaciones')
        total_conversaciones = cursor.fetchone()[0]
        
        cursor.execute('SELECT COUNT(DISTINCT tramite_id) FROM rpa_logs')
        total_rpa = cursor.fetchone()[0]
        
        cursor.execute('''
            SELECT tipo, COUNT(*) as cantidad
            FROM tramites
            GROUP BY tipo
        ''')
        por_tipo = [{'tipo': row[0], 'cantidad': row[1]} for row in cursor.fetchall()]
        
        cursor.execute('''
            SELECT estado, COUNT(*) as cantidad
            FROM tramites
            GROUP BY estado
        ''')
        por_estado = [{'estado': row[0], 'cantidad': row[1]} for row in cursor.fetchall()]
        
        cursor.execute('''
            SELECT DATE(fecha_registro) as fecha, COUNT(*) as cantidad
            FROM tramites
            GROUP BY DATE(fecha_registro)
            ORDER BY fecha DESC
            LIMIT 7
        ''')
        tendencia = [{'fecha': row[0], 'cantidad': row[1]} for row in cursor.fetchall()]
        
        conn.close()
        
        return {
            'total_tramites': total_tramites,
            'total_conversaciones': total_conversaciones,
            'total_rpa': total_rpa,
            'por_tipo': por_tipo,
            'por_estado': por_estado,
            'tendencia': tendencia
        }
    
    def obtener_tramites_recientes(self, limite=10):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute('''
            SELECT id, tipo, nombre, email, estado, fecha_registro
            FROM tramites
            ORDER BY fecha_registro DESC
            LIMIT ?
        ''', (limite,))
        
        tramites = []
        for row in cursor.fetchall():
            tramites.append({
                'id': row[0],
                'tipo': row[1],
                'nombre': row[2],
                'email': row[3],
                'estado': row[4],
                'fecha_registro': row[5]
            })
        
        conn.close()
        return tramites
