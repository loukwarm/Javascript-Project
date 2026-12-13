import { get_catagories } from "./api.js"
export { setup }
export { catagories, session_token }


let session_token = sessionStorage.getItem("token")

let catagories = {}

async function setup() {
    await create_catagories();

    console.log(session_token);
    if (session_token == null) {
        session_token = crypto.getRandomValues(new Uint32Array(1))[0];
    }
    session_token = Number(session_token)
    sessionStorage.setItem("token", session_token)

}

async function create_catagories() {
    let data = await get_catagories()
    for (let i = 0; i < data.length; i++) {
        let item = data[i]
        catagories[item.name] = item.id
    };
    console.log(catagories)
}