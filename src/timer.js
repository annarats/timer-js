export function initTimer({ selector, deadline }) {

    const timer = document.querySelector(selector),
          daysElem = timer.querySelector('#days'),
          hoursElem = timer.querySelector('#hours'),
          minutesElem = timer.querySelector('#minutes'),
          secondsElem = timer.querySelector('#seconds');

    function getTimeRemaining(endtime) {
        const t = Date.parse(endtime) - Date.parse(new Date()),
              days = Math.floor(t / (1000 * 60 * 60 * 24)),
              hours = Math.floor((t / (1000 * 60 * 60)) % 24),
              minutes = Math.floor((t / (1000 * 60)) % 60),
              seconds = Math.floor((t / 1000) % 60);

        return { total: t, days, hours, minutes, seconds };
    }

    function getZero(num) {
        return (num >= 0 && num < 10) ? `0${num}` : num;
    }

    function updateClock() {
        const t = getTimeRemaining(deadline);

        daysElem.innerHTML = getZero(t.days);
        hoursElem.innerHTML = getZero(t.hours);
        minutesElem.innerHTML = getZero(t.minutes);
        secondsElem.innerHTML = getZero(t.seconds);

        if (t.total <= 0) {
            clearInterval(timeInterval);
        }
    }

    updateClock();
    const timeInterval = setInterval(updateClock, 1000);
}
