const popup = document.getElementById('popup');
const okBtn = document.getElementById('ok-btn');
const gameContainer = document.getElementById('game-container');

okBtn.onclick = function() {
  popup.style.display = 'none';
  gameContainer.style.display = 'flex';
  startGame();
};

function startGame() {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const bucketImg = new Image();
  bucketImg.src = 'https://static.wikia.nocookie.net/minecraft_gamepedia/images/5/5d/Bucket.png';
  const heartWhite = new Image();
  heartWhite.src = 'https://static.wikia.nocookie.net/minecraft_gamepedia/images/5/52/Heart_empty.png';
  const heartRed = new Image();
  heartRed.src = 'https://static.wikia.nocookie.net/minecraft_gamepedia/images/3/33/Heart_full.png';

  let bucketX = 165;
  const bucketY = 510;
  let bucketSpeed = 0;
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') bucketSpeed = -7;
    if (e.key === 'ArrowRight') bucketSpeed = 7;
  });
  document.addEventListener('keyup', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') bucketSpeed = 0;
  });

  let hearts = [];
  let frames = 0;
  let redHeartCaught = false;

  function spawnHeart() {
    let type = Math.random() < 0.8 ? 'white' : (Math.random() < 0.5 ? 'red' : 'white');
    let x = Math.random() * (canvas.width - 28);
    hearts.push({
      x: x,
      y: -30,
      type: type
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw bucket
    ctx.drawImage(bucketImg, bucketX, bucketY, 78, 65);

    // Draw and animate hearts
    for (let heart of hearts) {
      let img = heart.type === 'white' ? heartWhite : heartRed;
      ctx.drawImage(img, heart.x, heart.y, 28, 28);
      heart.y += 4;
      // Collision
      if (
        heart.y + 28 > bucketY &&
        heart.x + 17 > bucketX &&
        heart.x < bucketX + 78
      ) {
        // Caught
        if (heart.type === 'red' && !redHeartCaught) {
          redHeartCaught = true;
          setTimeout(() => window.location.href = 'gallery.html', 1000);
        }
        heart.y = 9999;
      }
    }
    // Move bucket
    bucketX += bucketSpeed;
    if (bucketX < 0) bucketX = 0;
    if (bucketX > canvas.width - 78) bucketX = canvas.width - 78;
    // Remove off-screen hearts
    hearts = hearts.filter(h => h.y < canvas.height + 40);
  }

  function loop() {
    frames++;
    if (frames % 36 === 0) spawnHeart();
    draw();
    if (!redHeartCaught) requestAnimationFrame(loop);
  }
  loop();
}