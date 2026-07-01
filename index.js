let btn = document.querySelector("button");
let content = document.querySelector(".right-content");
let input = document.querySelector("input");
btn.onclick = function () {
    let ajax = new XMLHttpRequest();
    ajax.open("GET", "https://api.postalpincode.in/pincode/" + input.value, true);
    ajax.send();

    // get response
    ajax.onload = function () {
        btn.innerHTML = "Check Address";
        console.log(JSON.parse(ajax.response));
        let response = JSON.parse(ajax.response);
        if (response[0].Status == "Success") {
            content.innerHTML = `
<div class="info">
<span>🏙 City</span>
<strong>${response[0].PostOffice[0].Block}</strong>
</div>

<div class="info">
<span>🌍 State</span>
<strong>${response[0].PostOffice[0].Circle}</strong>
</div>

<div class="info">
<span>🇮🇳 Country</span>
<strong>${response[0].PostOffice[0].Country}</strong>
</div>

<div class="info">
<span>📌 District</span>
<strong>${response[0].PostOffice[0].District}</strong>
</div>

<div class="info">
<span>🏠 Area</span>
<strong>${response[0].PostOffice[0].Name}</strong>
</div>
`;
        }
        else {
            alert("Wrong Pincode")
        }
    }
}