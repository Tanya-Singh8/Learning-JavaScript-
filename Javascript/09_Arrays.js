const marvel_heros=["thor","Captain America","IronMan","Wonda"]
const dc_heroes=["superman","flash","batman","Elastic girl"]

// marvel_heros.push(dc_heroes)

// console.log(marvel_heros)
// console.log(marvel_heros[4][1])

// const allHeros=marvel_heros.concat(dc_heroes)
// console.log(allHeros)

const all_new_heroes=[...marvel_heros,...dc_heroes]
console.log(all_new_heroes)