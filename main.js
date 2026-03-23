function classifyConsumption () {

    let consumption = document.getElementById("consumption").value;
    let classification = document.getElementById("classification");

    if (consumption >= 0 && consumption <= 100) {
        window.alert ("Lifeline Consumer: You are eligible for discounted electricity rates.");
}

    else if (consumption > 100 && consumption <= 200) {
        window.alert ("Low Consumption: You are charged the normal residential rate.");
    }

    else if (consumption > 200 && consumption <= 300) {
        window.alert ("Average Consumption: Your electricity usage is typical.");
    }

    else if (consumption > 300 && consumption <= 500) {
        window.alert ("High Consumption: Your electricity usage is higher than average.");
    }

    else if (consumption > 500) {
        window.alert ("Very High Consumption: You are a heavy electricity user.");
    }

    else {
        window.alert ("Invalid input. Please enter a valid electricity consumption value.");
    }
}   