// Fetches definition from Urban Dictionary API

async function getDefinition() {

    let word = document.getElementById("wordInput").value;

    let url = `https://mashape-community-urban-dictionary.p.rapidapi.com/define?term=${word}`;

    let options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': 'b945b3c8famsh6fdce7be21eb97bp179ff9jsnd042b20560c4',
            'X-RapidAPI-Host': 'mashape-community-urban-dictionary.p.rapidapi.com'
        }
    };

    document.getElementById("result").innerHTML = "Loading...";

    try {
        let response = await fetch(url, options);
        let data = await response.json();

        if (data.list.length > 0) {
            document.getElementById("result").innerHTML =
                "<b>Definition:</b><br>" + data.list[0].definition;
        } else {
            document.getElementById("result").innerHTML = "No definition found 😢";
        }

    } catch (error) {
        document.getElementById("result").innerHTML = "Error loading definition.";
        console.error(error);
    }
}
