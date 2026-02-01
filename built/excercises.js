import { askChoiceQuestion, askNumberQuestion, echo, randomNumber, writeParagraph } from "./scratch-text.js";

async function Game2() {
    let R = randomNumber(1, 20);
    echo(false);
    //writeParagraph(`The right answer is ${R}`)
    let G = await askNumberQuestion(`Please guess and insert your number down
     bellow, but the number shouldn't be bigger than 20.`);
    writeParagraph(`Please guess and insert your number down bellow, but the number 
    shouldn't be bigger than 20`);
    while (G !== R) {
        if (G > R)
            writeParagraph(`You guessed ${G} , and your number is to big, you lost! 😢`);
        if (G < R)
            writeParagraph(`You guessed ${G} , and your number is to small, you lost! 😢`);
        G = await askNumberQuestion(`Try again.`);
    }
    writeParagraph(`You guessed ${G} , and you won!🏆`);
    await askChoiceQuestion(`Do you want to restart?`, `Yes`);
    window.location.reload();
}
Game2();
//# sourceMappingURL=excercises.js.map