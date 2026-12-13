import { make_request } from "./make-request.js"
import { endpointRequest } from "./make-request.js"
import { session_token } from "./settings.js"

export { get_data, get_catagories }


const URL = "https://opentdb.com/"

async function get_catagories() {
    var json = await make_request(URL + "api_category.php")
    return json.trivia_categories
}


async function get_data(){
    
} 


async function fetch_question(catagory_id, difficulty, type) {
    
}