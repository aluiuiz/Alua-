// DOM жүктелген соң орындалатын код
document.addEventListener('DOMContentLoaded', () => {
    console.log('BTS Tickets site loaded');

    // "Buy" сілтемесіне click эффект қосу
    const buyLink = document.querySelector('nav a[href="#"]:nth-child(3)');
    if (buyLink) {
        buyLink.addEventListener('click', (e) => {
            e.preventDefault(); // сілтемені ашпау
            alert('Билеттерді сатып алу функциясы әзірленуде!');
        });
    }
});
