const URL_BASE = "http://localhost:3000/partidas";

async function probarAPI() {
    console.log("1. Consultar todas las partidas");
    let res = await fetch(URL_BASE);
    console.log(await res.json());

    console.log("2. Registrar nueva partida");
    res = await fetch(URL_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jugador: "Emilio" })
    });
    console.log(await res.json());

    console.log("3. Intentar adivinar en partida 1 (numero 5, el secreto es 7)");
    res = await fetch(`${URL_BASE}/1`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numero: 5 })
    });
    console.log(await res.json());

    console.log("4. Intentar adivinar en partida 1 (numero 9, el secreto es 7)");
    res = await fetch(`${URL_BASE}/1`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numero: 9 })
    });
    console.log(await res.json());

    console.log("5. Acertar numero en partida 1 (numero 7)");
    res = await fetch(`${URL_BASE}/1`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numero: 7 })
    });
    console.log(await res.json());

    console.log("6. Intentar jugar en partida finalizada (id 2)");
    res = await fetch(`${URL_BASE}/2`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numero: 3 })
    });
    console.log(await res.json());

    console.log("Resultado final de partidas");
    res = await fetch(URL_BASE);
    console.log(await res.json());
}

probarAPI();