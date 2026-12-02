function getMonthName(month) {
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    if (month >= 1 && month <= 12 && month % 1 === 0) {
        return months[month - 1];
    } else {
        return "Invalid Month";
    }
}

module.exports = getMonthName;
