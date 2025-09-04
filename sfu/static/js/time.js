// Обновление времени в реальном времени
        function updateTime() {
            const now = new Date();
            const timeString = now.toLocaleTimeString('ru-RU');
            document.getElementById('current-time').textContent = timeString;
        }
        
        // Обновляем время сразу и затем каждую секунду
        updateTime();
        setInterval(updateTime, 1000);