import { categories } from "./settings.js"
import { shuffle_array } from "./helper.js"
export { rules, buttons }


function rules() {
    return `
    <ul id="rule list">
    <li>
    <select name="difficulty" id="difficulty_select">
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
    </select>
    </li>
    <li>
    <select name="category" id="category_select">
        ${items()}
    </select>
    </li>
    <li>
    <select name="type" id="type_select">
        <option value="multiple">Multiple Choice</options>
        <option value="boolean">True/False</options>
    </select>
    </li>
    </ul>`;
}

function items() {
    let string = ""
    let keys = Object.keys(categories)
    console.log(keys)
    keys.map((a) => string += `<option value="${categories[a]}">${a}</option> \n`)
    return string
}


function buttons(question) {
    let correct = question.correct_answer;
    let other_answer = question.incorrect_answers;
    console.log(other_answer)


    let answers = [correct]
    other_answer.map((a) => {answers.push(a)})
    answers = shuffle_array(answers)


    let elements = "" 
    answers.map((a) => {
        if (a == correct) {
            elements += `<button class="answer" id="correct">${a}</button> \n`
        } else {
            elements += `<button class="answer">${a}</button> \n`
        }
    });
    return elements
}