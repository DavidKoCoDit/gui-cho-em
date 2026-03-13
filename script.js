// Các câu nói trêu chọc khi bấm nút No
const noMessages = [
    "Cho ní nói lại đó =)))",
    "Nghĩ lại đi mà!",
    "Thật sự luôn?",
    "Đừng bấm Không mà 😢",
    "Cho cơ hội nữa đó...",
    "Nút Yes ở bên kia kìa!!!",
    "Trái tim tui đau quá man...",
	"Bà Xạo quá đó!",
	"Nói yes dắt đi ăn jolibee!!"
];

let noClickCount = 0;

function handleNoClick() {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const teaseToast = document.getElementById('tease-toast');

    // 1. Hiển thị tin nhắn trêu chọc
    teaseToast.innerText = noMessages[noClickCount % noMessages.length];
    noClickCount++;

    // 2. Làm nút Yes to dần lên để "ép" bấm
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize + 15}px`;
    yesBtn.style.padding = `${currentSize / 2 + 10}px ${currentSize + 25}px`;

    // 3. Làm nút No chạy lung tung trên màn hình
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;
    
    // Tính toán vị trí ngẫu nhiên
    const randomX = Math.random() * maxX - (window.innerWidth / 2) + (noBtn.offsetWidth / 2);
    const randomY = Math.random() * maxY - (window.innerHeight / 2) + (noBtn.offsetHeight / 2);
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    noBtn.style.position = 'absolute';
	
	const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-toggle');
    
    audio.play();        
    btn.innerText = "🔊";
}

function handleYesClick() {
    // Đổi chữ và đổi ảnh GIF khi đồng ý
    document.querySelector('h1').innerText = "Yayyy! Mãi iu! ❤️";
    document.getElementById('cat-gif').src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif";
    
    // Giấu các nút đi
    document.querySelector('.buttons').style.display = "none";
    document.getElementById('tease-toast').style.display = "none";
	
	const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-toggle');
    
    audio.play();
    btn.innerText = "🔊";
}

function toggleMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-toggle');
    
    // Bỏ chế độ im lặng (muted) vì trình duyệt thường chặn phát nhạc tự động
    if (audio.muted) {
        audio.muted = false;
    }

    if (audio.paused) {
        audio.play();
        btn.innerText = "🔊";
    } else {
        audio.pause();
        btn.innerText = "🔇";
    }
}