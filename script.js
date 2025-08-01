/************ Problem 1 *************/

for (let number = 1; number <= 100; number += 1) {
    console.log(`${number}`)
    if (number % 3 == 0 && number % 5 == 0) {
        console.log(`${number} is divisible by 3, "fizz"`)
        console.log(`${number} is divisible by 5, "buzz"`)
        console.log(`${number} is divisible by both 3 and 5, "fizz buzz"`)
    } else if (number % 3 == 0 || number % 5 == 0) {
        if (number % 3 === 0) {
            console.log(`${number} is divisible by 3, "fizz"`)
        }
        else {

            console.log(`${number} is divisible by 5, "buzz"`)
        }

    }
    else {
        console.log(`number ${number} not divisible by both 3 and 5`)
    }
}

/************ Problem 2 *************/

