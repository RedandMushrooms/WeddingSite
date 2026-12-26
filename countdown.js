
const TEST_MODE = false;

const weddingDate = new Date("2026-12-28T00:00:00+08:00").getTime();

const testDate = new Date().getTime() + (1 * 1000);

// Select which countdown date to use
const targetDate = TEST_MODE ? testDate : weddingDate;

function updateCountdown() {

  const now = new Date().getTime();
  const distance = targetDate - now;

  const countdown = document.getElementById("countdown");
  const announcement = document.getElementById("weddingAnnouncement");

  if (distance <= 0) {

    countdown.style.display = "none";
    announcement.hidden = false;

    clearInterval(countdownInterval);

    return;
  }

  const totalDays = Math.floor(distance / (1000 * 60 * 60 * 24));

  const months = Math.floor(totalDays / 30);
  const remainingDays = totalDays % 30;
  const weeks = Math.floor(remainingDays / 7);
  const days = remainingDays % 7;

  document.getElementById("months").textContent = months;
  document.getElementById("weeks").textContent = weeks;
  document.getElementById("days").textContent = days;
}

updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);