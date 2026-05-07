from flask import Flask, render_template, request, jsonify
from deep_translator import GoogleTranslator
from langdetect import detect, DetectorFactory

# Ensure consistent language detection
DetectorFactory.seed = 0

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/translate', methods=['POST'])
def translate():
    try:
        data = request.json
        text = data.get('text', '').strip()
        
        if not text:
            return jsonify({'error': 'Please enter some text.'}), 400

        # Bonus: Language Detection
        detected_lang = detect(text)
        
        # Core Translation: French (fr) to English (en)
        # Note: source='auto' allows it to work even if the user types English
        translated = GoogleTranslator(source='auto', target='en').translate(text)
        
        return jsonify({
            'translated_text': translated,
            'detected_lang': detected_lang
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)