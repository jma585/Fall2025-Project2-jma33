// background image array and array index for cycling backgrounds
let array_index = 0;
let backgrounds = ['https://images.unsplash.com/photo-1716881139357-ddcb2f52940c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bmVidWxhfGVufDB8fDB8fHww',
            'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dW5pdmVyc2V8ZW58MHx8MHx8fDA%3D',
            'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHVuaXZlcnNlJTIwd2FsbHBhcGVyfGVufDB8fDB8fHww',
            'https://images.unsplash.com/photo-1464802686167-b939a6910659?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dW5pdmVyc2V8ZW58MHx8MHx8fDA%3D',
            'https://images.unsplash.com/photo-1451187580459-43490279c0fa?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dW5pdmVyc2V8ZW58MHx8MHx8fDA%3D'];

// format webpage title and backgrounds
$('#page_title').tooltip({
    content: "Change Universe",
    position: { my: "left top", at: "right bottom" },
});

document.getElementById('page_title').addEventListener("click", function() {
    array_index = (array_index + 1) % backgrounds.length;
    document.body.style.backgroundImage = `url(${backgrounds[array_index]})`;
});

// hide the time and search result divs
$('#time').hide();
$('#searchResults').hide();

// search button
$('#searchButton').button({
    label: "Search"
});
$('#searchButton').click(function(){
    $('#searchResults').show();
    execute_search();
});

// time button
$('#timeButton').button({
    label: "Time"
});
$('#timeButton').click(function(){
    const now = new Date();

    const formatter24hr = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
    const formatted_time = formatter24hr.format(now);
    
    $('#time').html(`<p>${formatted_time}</p>`);
    $('#time').dialog({
        width: 80
    });
});

// lucky button
$('#luckyButton').button({
    label: "I'm Feeling Lucky"
});
$('#luckyButton').click(function(){
    const searchVal = $('#query').val();
    if (searchVal == "") {
        alert("Enter a search query!");
    } else {
        open_first_url(searchVal);
    }
});

// function to get search queries
async function execute_search() {
    const searchVal = $('#query').val();
    if (searchVal == "") {
        alert("Enter a search query!");
    } else {
        const API_key = process.env.API_key;
        const search_engine_id = process.env.search_engine_id;
        const get_url = `https://www.googleapis.com/customsearch/v1?key=${API_key}&cx=${search_engine_id}&q=${searchVal}`;

        try {
            await $.get(get_url, function(data, status) {
                let results = "";
                for (let i = 0; i < data.items.length; i++) {
                    results += 
                        `<div class="result-div ui-corner-all">
                            <h3 class="result-title">
                                <a href="${data.items[i].link}">${data.items[i].title}</a>
                            </h3>
                            <a class="result-title result-link" href="${data.items[i].link}">${data.items[i].link}</a>
                            <p class="result-snippet">${data.items[i].snippet}</p>
                        </div>`;
                }
                $('#searchResults').html(results);
            });
        } catch (error) {
            console.error("Search failed: ", error);
        }
    }
}

// function for lucky button, open page of first search result
async function open_first_url(searchVal) {
    const API_key = process.env.API_key;
    const search_engine_id = process.env.search_engine_id;
    const get_url = `https://www.googleapis.com/customsearch/v1?key=${API_key}&cx=${search_engine_id}&q=${searchVal}`;
    try {
        const result = await $.get(get_url, function(data, status) {
            first_url = data.items[0].link;
            window.open(first_url, '_blank');
        });
    } catch (error) {
        console.error("Getting first url failed:", error);
    }
}