// 获取DOM元素
const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const brushSize = document.getElementById('brushSize');
const brushSizeValue = document.getElementById('brushSizeValue');
const clearBtn = document.getElementById('clearBtn');
const eraserBtn = document.getElementById('eraserBtn');
const exportBtn = document.getElementById('exportBtn');

// 设置画布尺寸
function resizeCanvas() {
    const container = canvas.parentElement;
    const padding = 40; // 容器内边距
    canvas.width = container.clientWidth - padding;
    canvas.height = 600;
    
    // 设置画布背景色
    ctx.fillStyle = '#2c3e50';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// 初始化画布
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// 绘画状态
let isDrawing = false;
let currentColor = '#ffffff';
let currentBrushSize = 5;
let isEraser = false;
let lastX = 0;
let lastY = 0;

// 更新画笔大小显示
brushSize.addEventListener('input', (e) => {
    currentBrushSize = parseInt(e.target.value);
    brushSizeValue.textContent = currentBrushSize + 'px';
});

// 更新颜色
colorPicker.addEventListener('input', (e) => {
    currentColor = e.target.value;
    isEraser = false;
    eraserBtn.classList.remove('active');
});

// 清除画布
clearBtn.addEventListener('click', () => {
    if (confirm('确定要清除所有内容吗？')) {
        ctx.fillStyle = '#2c3e50';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
});

// 橡皮擦功能
eraserBtn.addEventListener('click', () => {
    isEraser = !isEraser;
    if (isEraser) {
        eraserBtn.classList.add('active');
    } else {
        eraserBtn.classList.remove('active');
    }
});

// 获取鼠标/触摸位置
function getEventPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    if (e.touches) {
        return {
            x: (e.touches[0].clientX - rect.left) * scaleX,
            y: (e.touches[0].clientY - rect.top) * scaleY
        };
    } else {
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    }
}

// 开始绘画
function startDrawing(e) {
    e.preventDefault();
    isDrawing = true;
    const pos = getEventPos(e);
    lastX = pos.x;
    lastY = pos.y;
}

// 绘画中
function draw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    
    const pos = getEventPos(e);
    const currentX = pos.x;
    const currentY = pos.y;
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    
    if (isEraser) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = currentBrushSize * 2;
    } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = currentBrushSize;
    }
    
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    
    lastX = currentX;
    lastY = currentY;
}

// 停止绘画
function stopDrawing(e) {
    if (isDrawing) {
        isDrawing = false;
        e.preventDefault();
    }
}

// 鼠标事件
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

// 触摸事件（移动设备支持）
canvas.addEventListener('touchstart', startDrawing);
canvas.addEventListener('touchmove', draw);
canvas.addEventListener('touchend', stopDrawing);
canvas.addEventListener('touchcancel', stopDrawing);

// 导出图片
exportBtn.addEventListener('click', () => {
    // 创建下载链接
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `黑板画图_${new Date().getTime()}.png`;
    link.href = dataURL;
    
    // 触发下载
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // 显示提示
    const originalText = exportBtn.textContent;
    exportBtn.textContent = '✓ 已导出！';
    exportBtn.style.background = 'linear-gradient(135deg, #27ae60, #229954)';
    
    setTimeout(() => {
        exportBtn.textContent = originalText;
        exportBtn.style.background = '';
    }, 2000);
});

// 防止页面滚动（触摸设备）
document.addEventListener('touchmove', (e) => {
    if (e.target === canvas) {
        e.preventDefault();
    }
}, { passive: false });
