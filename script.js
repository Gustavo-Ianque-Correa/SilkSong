// Função para calcular o tempo restante até amanhã às 10:00
function getTimeRemaining() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0);
    
    const total = tomorrow - now;
    
    if (total <= 0) {
        return {
            total: 0,
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        };
    }
    
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    const hours = Math.floor((total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((total % (1000 * 60)) / 1000);
    
    return {
        total,
        days,
        hours,
        minutes,
        seconds
    };
}

// Função para atualizar a contagem regressiva
function updateCountdown() {
    const time = getTimeRemaining();
    
    if (time.total <= 0) {
        // Tempo acabou, mostrar mensagem
        document.getElementById('countdown').style.display = 'none';
        document.getElementById('message').style.display = 'block';
        return;
    }
    
    // Atualizar os números na tela
    document.getElementById('days').textContent = time.days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = time.hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = time.minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = time.seconds.toString().padStart(2, '0');
}

// Atualizar a contagem a cada segundo
setInterval(updateCountdown, 1000);

// Executar imediatamente para evitar delay inicial
updateCountdown(); 