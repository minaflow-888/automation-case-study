const ctx = document.getElementById('timeChart').getContext('2d');

// Podaci: minuta po leadu (manual vs automated)
// Manual: 5 min = 300 sekundi
// Automated: 10 sekundi
// Ali za grafikon prikazujemo u minutama po 10 leadova (sedmično)
const manualWeekly = 50;      // 10 leadova * 5 min = 50 min sedmično
const autoWeekly = 1.67;      // 10 leadova * 10 sec = ~1.67 min sedmično

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Ručno praćenje', 'Automatizirano'],
        datasets: [{
            label: 'Utrošeno vrijeme (minuta sedmično)',
            data: [manualWeekly, autoWeekly],
            backgroundColor: ['#e63946', '#2b9348'],
            borderRadius: 8,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: { position: 'top' },
            tooltip: { callbacks: {
                label: (context) => `${context.raw} minuta sedmično`
            }}
        },
        scales: {
            y: {
                title: { display: true, text: 'Minute / sedmica' },
                beginAtZero: true
            }
        }
    }
});