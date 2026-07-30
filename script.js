* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    height: 100vh;
    background: #0a0a0a url('assets/images/dark-background.jpg') no-repeat center center/cover;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'Cinzel', serif;
    color: #fff;
}

.book-container {
    position: relative;
    text-align: center;
}

#magicBook {
    width: 250px;
    cursor: pointer;
    transition: transform 0.5s, filter 0.5s;
}

#magicBook:hover {
    transform: scale(1.05);
    filter: drop-shadow(0 0 20px gold);
}

.glow {
    position: absolute;
    width: 250px;
    height: 250px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(255, 215, 0, 0.3), transparent 70%);
    filter: blur(25px);
    animation: pulse 2s infinite alternate;
}

@keyframes pulse {
    from { opacity: 0.3; }
    to { opacity: 0.7; }
}

.touch {
    margin-top: 15px;
    font-size: 1.2em;
    opacity: 0.8;
}
