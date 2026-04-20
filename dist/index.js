"use strict";
class Serie {
    constructor(id, name, channel, seasons, description, url, image) {
        this.id = id;
        this.name = name;
        this.channel = channel;
        this.seasons = seasons;
        this.description = description;
        this.url = url;
        this.image = image;
    }
}
const series = [
    new Serie(1, "Breaking Bad", "AMC", 5, "Set and filmed in Albuquerque, New Mexico, the series tells the story of Walter White, a struggling and depressed high school chemistry teacher who is diagnosed with lung cancer", "https://www.amc.com/shows/breaking-bad", "https://i.imgur.com/GGje0vc.jpg"),
    new Serie(2, "Orange Is the New Black", "Netflix", 6, "The series begins revolving around Piper Chapman, a woman in her thirties living in New York City who is sentenced to 15 months in Litchfield Penitentiary", "https://www.netflix.com/co/title/70242311", "https://i.imgur.com/EvKe48G.jpg"),
    new Serie(3, "Game of Thrones", "HBO", 7, "American fantasy drama", "https://www.hbo.com/game-of-thrones", "https://i.imgur.com/TDCEV1S.jpg"),
    new Serie(4, "The Big Bang Theory", "CBS", 12, "Leonard and Sheldon are brilliant physicists—geniuses in the laboratory but socially challenged everywhere else.", "https://www.cbs.com/shows/big_bang_theory/about/", "https://i.imgur.com/uAEpVWk.jpg"),
    new Serie(5, "Sherlock", "BBC", 4, "Sherlock depicts consulting detective Sherlock Holmes (Benedict Cumberbatch) solving various mysteries in modern-day London.", "https://www.bbc.co.uk/programmes/b018ttws", "https://i.imgur.com/02B7qhj.jpg"),
    new Serie(6, "A Very English Scandal", "BBC", 2, "A fact-based three-part British television comedy-drama miniseries based on John Preston's book of the same name.", "https://www.bbc.co.uk/programmes/p065smy4", "https://i.imgur.com/D4y3DrQ.jpg"),
];
function mostrarDetalle(index) {
    const serie = series[index];
    const detalle = document.getElementById('detalle');
    detalle.innerHTML = `
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">${serie.name}</h5>
        <h6 class="card-subtitle mb-2 text-muted">${serie.channel} | ${serie.seasons} temporadas</h6>
        <p class="card-text">${serie.description}</p>
        <a href="${serie.url}" target="_blank" class="btn btn-primary">Ver más</a>
      </div>
    </div>
  `;
}
const filas = series.map((s, i) => `
  <tr style="cursor:pointer" onclick="mostrarDetalle(${i})">
    <td>${s.id}</td>
    <td>${s.name}</td>
    <td>${s.channel}</td>
    <td>${s.seasons}</td>
  </tr>
`).join('');
const promedio = series.reduce((sum, s) => sum + s.seasons, 0) / series.length;
document.getElementById('tabla-body').innerHTML = filas;
document.getElementById('promedio').innerHTML = `Promedio de temporadas: <strong>${promedio.toFixed(2)}</strong>`;
