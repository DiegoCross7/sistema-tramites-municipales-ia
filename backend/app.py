from flask import Flask, request, jsonify
from flask_cors import CORS
from chatbot import ChatBot
from database import Database
from rpa_service import RPAService

app = Flask(__name__)
CORS(app)

chatbot = ChatBot()
db = Database()
rpa = RPAService()

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    mensaje = data.get('mensaje', '')
    sesion_id = data.get('sesion_id', 'default')
    
    respuesta = chatbot.procesar_mensaje(mensaje, sesion_id)
    
    return jsonify({
        'respuesta': respuesta,
        'sesion_id': sesion_id
    })

@app.route('/api/estadisticas', methods=['GET'])
def estadisticas():
    stats = db.obtener_estadisticas()
    return jsonify(stats)

@app.route('/api/tramites', methods=['GET'])
def tramites():
    limite = request.args.get('limite', 10, type=int)
    tramites_recientes = db.obtener_tramites_recientes(limite)
    return jsonify(tramites_recientes)

@app.route('/api/rpa/procesar', methods=['POST'])
def procesar_rpa():
    data = request.json
    tramite_id = data.get('tramite_id')
    
    if not tramite_id:
        return jsonify({'error': 'tramite_id requerido'}), 400
    
    resultado = rpa.procesar_tramite_automatico(tramite_id)
    return jsonify(resultado)

@app.route('/api/rpa/auto', methods=['POST'])
def procesar_rpa_auto():
    data = request.json
    tramites_ids = data.get('tramites_ids', [])
    
    if not tramites_ids:
        return jsonify({'error': 'tramites_ids requerido'}), 400
    
    resultado = rpa.procesar_lote_tramites(tramites_ids)
    return jsonify(resultado)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
