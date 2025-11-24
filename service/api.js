const url = "http://localhost:3002/get-token";
const baseURL = "https://corteza.duvitra.com/api";
let accessToken = "";

const modules = {
    "careers": {
        namespaceID: "458313357131382785",
        moduleID: "458313357140819969"
    },
    "projects": {
        namespaceID: "458313357131382785",
        moduleID: "458313357136953345"
    },
    "services": {
        namespaceID: "458313357131382785",
        moduleID: "458313357132234753"
    },
    "gallery": {
        namespaceID: "458313357131382785",
        moduleID: "458313357134528513"
    }
};

export const getToken = async () => {
    try {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: "wenquro",
                password: "wenquro@123"
            })
        });

        const data = await res.json();
        accessToken = data.access_token;
        return accessToken;

    } catch (err) {
        console.error("Token Error:", err);
    }
};


export const getList = async (id) => {

    if (!accessToken) {
        await getToken();
    }

    const r = await fetch(`${baseURL}/compose/namespace/${modules[id].namespaceID}/module/${modules[id].moduleID}/record/`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accessToken}`
        }
    });

    const res = await r.json();

    if(res && res.response){
        const t = res.response.set.map(x => {
            const o = {};
            x.values.forEach(y => {
                o[y.name] = y.value
            });
            x.values = o
            return x
        });
        return t
    }else{
        return []
    }
}

export const getImageByID = async (id, module) => {
    const r = await fetch(`${baseURL}/compose/namespace/${modules[module].namespaceID}/attachment/record/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${accessToken}`
        }
    });
    const res = await r.json();
    console.log(baseURL + res.response.url)
    return baseURL + "/compose" + res.response.url
}
