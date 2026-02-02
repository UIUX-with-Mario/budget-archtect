const prompt = require("prompt-sync")()

let name = prompt("Enter your name: ")
let weeklyBudget = parseInt(prompt("Enter your weekly budget: "))

const calculateDaily = (total) => {
    return total/7
}

let dailyLimit = calculateDaily(weeklyBudget)

if (dailyLimit < 2000) {
    console.log (`Hello ${name}, your daily limit is ₦${dailyLimit}. Avoid luxury expenses`)
} else if (dailyLimit >= 2000 && dailyLimit <= 10000) {
    console.log (`Hello ${name}, your daily limit is ₦${dailyLimit}. You have a balanced budget`)
} else {
    console.log (`Hello ${name}, your daily limit is ₦${dailyLimit}. Consider investing your surplus`)
}