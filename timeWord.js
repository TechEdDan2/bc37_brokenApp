// timeword solution

// the hour maps 00 to 23 to the word equivalent 
const timeToWordHour = {
    "00": "twelve",
    "01": "one",
    "02": "two",
    "03": "three",
    "04": "four",
    "05": "five",
    "06": "six",
    "07": "seven",
    "08": "eight",
    "09": "nine",
    "10": "ten",
    "11": "eleven",
    "12": "twelve",
    "13": "one",
    "14": "two",
    "15": "three",
    "16": "four",
    "17": "five",
    "18": "six",
    "19": "seven",
    "20": "eight",
    "21": "nine",
    "22": "ten",
    "23": "eleven",
};

// index corresponds to the minute value
const timeToWordMin = ["o'clock",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "fifteen",
    "sixteen",
    "seventeen",
    "eighteen",
    "nineteen",
    "twenty",
    "twenty one",
    "twenty two",
    "twenty three",
    "twenty four",
    "twenty five",
    "twenty six",
    "twenty seven",
    "twenty eight",
    "twenty nine",
    "thirty",
    "thirty one",
    "thirty two",
    "thirty three",
    "thirty four",
    "thirty five",
    "thirty six",
    "thirty seven",
    "thirty eight",
    "thirty nine",
    "forty",
    "forty one",
    "forty two",
    "forty three",
    "forty four",
    "forty five",
    "forty six",
    "forty seven",
    "forty eight",
    "forty nine",
    "fifty",
    "fifty one",
    "fifty two",
    "fifty three",
    "fifty four",
    "fifty five",
    "fifty six",
    "fifty seven",
    "fifty eight",
    "fifty nine"
];

/**
 * 
 * The timeWord function will generate a response
 *  based on a two digit colon two digit time String 
 *  input (ex. HH:MM) that converts the numeric 
 *  input to a word equivalent
 * 
 * For example, "10:12" becomes "ten twelve AM"
 * Special cases "00:00" returns "midnight"
 *  and "12:00" returns "noon"  
 * 
 * @param {String} time with hh:mm format
 * @returns {String} a string response
 */
function timeWord(time) {
    if (time === "00:00") {
        return "midnight";
    }
    if (time === "12:00") {
        return "noon";
    }

    let response = "";
    let hour = time.split(":")[0];
    let min = time.split(":")[1];

    response += timeToWordHour[hour];

    if (parseInt(min) > 0 && parseInt(min) < 10) {
        response += " oh " + timeToWordMin[parseInt(min)];
    } else {
        response += " " + timeToWordMin[parseInt(min)];
    }

    if (parseInt(hour) >= 12) {
        response += " PM"
    } else {
        response += " AM"
    }

    return response;
}

module.exports = timeWord;