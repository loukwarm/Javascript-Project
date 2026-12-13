import { categories } from "./settings.js"
export { rules }


function rules() {
    return `
    <ul id="rule list">
    <select name="difficulty" id="difficulty_select">
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
    </select>
    <select name="category" id="category_select">
        ${items()}
    </select>
    <select name="type" id="type_select">
        <option value="multiple">Multiple Choice</options>
        <option value="boolean">True/False</options>
    </select>
    </ul>`;
}

function items() {
    let string = ""
    let keys = Object.keys(categories)
    console.log(keys)
    keys.map((a) => string += `<option value="${categories[a]}">${a}</option> \n`)
    return string
}