async function fetchPrayerTimes() {
    try {
        const response = await fetch(
            "https://salim-api-proxy.salimahmed02.workers.dev/prayer"
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        document.getElementById("Gregorian").textContent =
            `Gregorian: ${data.date}`;

        const prayers = {
            Fajr: data.fajr,
            Duhr: data.dhuhr,
            Asr: data.asr,
            Maghreb: data.magrib,
            Isha: data.isha
        };

        Object.entries(prayers).forEach(([id, time]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = time;
            }
        });

    } catch (error) {
        console.error("Error fetching prayer times:", error);

        document.getElementById("Gregorian").textContent =
            "Unable to load prayer times";
    }
}

window.addEventListener("DOMContentLoaded", fetchPrayerTimes);