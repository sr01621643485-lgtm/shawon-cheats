let timerInterval = null;

function getDeviceId(){
    let id = localStorage.getItem("device_id");
    if(!id){
        id = "DEV-" + Math.random().toString(36).substr(2,10);
        localStorage.setItem("device_id", id);
    }
    return id;
}

function startCountdown(expireTime){
    if(timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(function(){
        let now = new Date().getTime();
        let diff = expireTime - now;

        if(diff <= 0){
            clearInterval(timerInterval);
            document.getElementById("logBox").innerHTML =
                "❌ Key expired. Generate new key.";
            document.getElementById("keyBox").innerHTML = "---";
            localStorage.removeItem("access_key");
            localStorage.removeItem("expire_time");
            return;
        }

        let h = Math.floor(diff / (1000 * 60 * 60));
        let m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        let s = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("logBox").innerHTML =
            "⏳ Time left: " + h + "h " + m + "m " + s + "s";
    }, 1000);
}

function generateKey(){
    let region = document.getElementById("region").value;
    if(region === ""){
        alert("Region select koro age!");
        return;
    }

    let now = new Date().getTime();
    let savedKey = localStorage.getItem("access_key");
    let expire = localStorage.getItem("expire_time");

    if(savedKey && expire && now < expire){
        document.getElementById("keyBox").innerHTML = savedKey;
        startCountdown(parseInt(expire));
        return;
    }

    let randomPart = Math.random().toString(36).substr(2,6).toUpperCase();
    let key = "Shawon_Cheats_" + randomPart;
    let expireTime = now + (24 * 60 * 60 * 1000);

    localStorage.setItem("access_key", key);
    localStorage.setItem("expire_time", expireTime);
    localStorage.setItem("device_id", getDeviceId());

    document.getElementById("keyBox").innerHTML = key;
    startCountdown(expireTime);
}

window.onload = function(){
    let savedKey = localStorage.getItem("access_key");
    let expire = localStorage.getItem("expire_time");

    if(savedKey && expire){
        document.getElementById("keyBox").innerHTML = savedKey;
        startCountdown(parseInt(expire));
    }
}