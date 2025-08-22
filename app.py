from flask import Flask, render_template

app = Flask(__name__)

# Homepage route
@app.route('/')
def homepage():
    return render_template('index.html')

# Timer page route
@app.route('/timer')
def timer():
    return render_template('timer.html')

# Focus Mode route
@app.route('/focus')
def focus_mode():
    return render_template('focus.html')

# Progress tracking page route
@app.route('/progress')
def progress():
    return render_template('progress.html')

if __name__ == '__main__':
    app.run(debug=True)
