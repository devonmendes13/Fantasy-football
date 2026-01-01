
const PLAYERS = [
  {name:"Josh Allen", pos:"QB", team:"BUF"},
  {name:"Patrick Mahomes", pos:"QB", team:"KC"},
  {name:"Lamar Jackson", pos:"QB", team:"BAL"},
  {name:"Christian McCaffrey", pos:"RB", team:"SF"},
  {name:"Derrick Henry", pos:"RB", team:"BAL"},
  {name:"CeeDee Lamb", pos:"WR", team:"DAL"},
  {name:"Tyreek Hill", pos:"WR", team:"MIA"},
  {name:"Justin Jefferson", pos:"WR", team:"MIN"},
  {name:"Travis Kelce", pos:"TE", team:"KC"},
  {name:"George Kittle", pos:"TE", team:"SF"},
  {name:"49ers DEF", pos:"DEF", team:"SF"},
  {name:"Chiefs DEF", pos:"DEF", team:"KC"},
  {name:"Justin Tucker", pos:"K", team:"BAL"},
  {name:"Harrison Butker", pos:"K", team:"KC"},
];

const ROSTER_LIMITS = {
  QB: 2,
  RB: 4,
  WR: 4,
  TE: 2,
  DEF: 1,
  K: 1
};

let league = null;

function createLeague() {
  const name = document.getElementById("leagueName").value;
  const user = document.getElementById("username").value;
  if(!name || !user) return alert("Enter league + name");

  league = {
    name,
    user,
    roster: [],
    points: 0,
    round: 0
  };

  document.getElementById("draft").classList.remove("hidden");
  renderPlayers();
}

function renderPlayers() {
  const ul = document.getElementById("players");
  ul.innerHTML = "";
  PLAYERS.forEach(p => {
    if(!league.roster.find(r => r.name === p.name)) {
      const li = document.createElement("li");
      li.textContent = `${p.name} (${p.pos} - ${p.team})`;
      li.onclick = () => draftPlayer(p);
      ul.appendChild(li);
    }
  });
}

function draftPlayer(player) {
  const sameTeam = league.roster.filter(p => p.team === player.team).length;
  const posCount = league.roster.filter(p => p.pos === player.pos).length;

  if(sameTeam >= 2) return alert("Max 2 players per NFL team");
  if(posCount >= ROSTER_LIMITS[player.pos])
    return alert(`Max ${ROSTER_LIMITS[player.pos]} ${player.pos}s allowed`);

  league.roster.push(player);
  renderRoster();
  renderPlayers();
}

function renderRoster() {
  const ul = document.getElementById("roster");
  ul.innerHTML = "";
  league.roster.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name} (${p.pos})`;
    ul.appendChild(li);
  });
}

function finishDraft() {
  const filled = Object.entries(ROSTER_LIMITS).every(([pos, max]) =>
    league.roster.filter(p => p.pos === pos).length === max
  );
  if(!filled) return alert("You must fill the entire roster");
  document.getElementById("scoring").classList.remove("hidden");
}

function simulateRound() {
  league.round++;
  let roundPoints = league.roster.length * Math.floor(Math.random() * 15 + 5);
  league.points += roundPoints;
  renderStandings(roundPoints);
}

function renderStandings(roundPoints) {
  const ul = document.getElementById("standings");
  const li = document.createElement("li");
  li.textContent = `Round ${league.round}: +${roundPoints} pts | Total: ${league.points}`;
  ul.appendChild(li);
}
