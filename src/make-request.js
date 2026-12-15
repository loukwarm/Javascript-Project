export {make_request, endpointRequest}


let requests = 0

// I wanted to add a throttle here to stop the project from being able to get a 429 error, it does not handle it properly.
async function make_request(url) {
    try{
        const response = await fetch(url);
        requests += 1
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        return result;
    } catch(error) {
        console.error(error.message);
    }
}

async function endpointRequest(url, endpoint, options) {
    try{
        if (options != ""){
            options = "?" + options
        }
        const response = await fetch(`${url}/${endpoint}${options}`);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        return result;
    } catch(error) {
        console.error(error.message);
        
    }
}