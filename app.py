from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/demo/perfume')
def perfume_demo():
    return render_template('perfume_demo.html')

@app.route('/contact', methods=['POST'])
def contact():
    # Simulate contact form submission
    data = request.form
    name = data.get('name')
    email = data.get('email')
    message = data.get('message')
    
    if not name or not email or not message:
        return jsonify({"status": "error", "message": "All fields are required."}), 400
        
    # Later this would send an email. For now, simulate success.
    print(f"Message received from {name} ({email}): {message}")
    
    return jsonify({"status": "success", "message": "Message received locally. Email integration can be configured later."})

if __name__ == '__main__':
    app.run(debug=True)
