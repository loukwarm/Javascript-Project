export {shuffle_array}

// I thought having a helper utility script would be very nice at this stage. It would have been a good idea to start doing this earlier.
// Having a script like this is how i go about programming video game projects.

// code taken from Stackoverflow, and edited by reccomendation of other user responses
// https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
function shuffle_array(array) {
    if (!Array.isArray(array)) {
        console.error(`Error: Tried to shuffle non array object. Passed parameter is type: ${typeof array}`)
        return array
    }
    let currentIndex = array.length;

    while (currentIndex != 0) {

    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
        array[randomIndex], array[currentIndex]];
    }
    return array
}
