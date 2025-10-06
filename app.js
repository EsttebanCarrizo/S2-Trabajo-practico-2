const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://Grupo-03:grupo03@cursadanodejs.ls9ii.mongodb.net/Node-js')
  .then(() => console.log('Conexión exitosa a MongoDB'))
  .catch(error => console.error('Error al conectar a MongoDB', error));

//Esquema Superheroes//
const superheroSchema = new mongoose.Schema({
  nombreSuperHeroe:{type: String, required: true},
  nombreReal: {type: String, required: true},
  edad: {type: Number, min:0},
  planetaOrigen: {type: String, default: 'Desconocido' },
  debilidad: String,
  poderes: [String],
  aliados: [String],
  enemigos: [String],
  createdAt: {type: Date, default: Date.now},
    creador: String
}, {collection: 'Grupo-03'});

const SuperHero = mongoose.model('SuperHero', superheroSchema);

//insetar Super Heroe//
async function insertSuperHero() {
  const hero = new SuperHero({
    nombreSuperHeroe: 'Man-Spider',
    nombreReal: 'Peter parker',
    edad: 25,
    planetaOrigen: 'Tierra',
    debilidad: 'Radiactiva',
    poderes: ['Trepar paredes','Setido aracnido','super fuerza','agilidad'],
    aliados: ['ManIron'],
    enemigos: ['Duende Verde'],
      creador: 'Martin'
  });
  await hero.save();
  console.log('Superheroe insertado:',hero);
}

insertSuperHero();

//actualizar documentp//
async function updateSuperHero(nombreSuperHeroe){
  const result = await SuperHero.updateOne(
    {nombreSuperHeroe: nombreSuperHeroe}, //Busca al super por el nombre// 
    {$set: {edad: 26} } ); //cambia la edad//
  console.log('Resultado de la actualizacion:', result);
  
  /* Esto es para mostrar el heroe por consola con los datos actualizados
  const heroeActualizado = await SuperHero.findOne({nombreSuperHeroe});
  console.log('SuperHeroe actualizado:',heroeActualizado);*/
}

updateSuperHero('Man-Spider');

//elimina el documento//
async function deleteSuperHero(nombreSuperHeroe){
  const result = await SuperHero.deleteOne({nombreSuperHeroe: nombreSuperHeroe});
  console.log('Superheroe eliminado:',result);
}

deleteSuperHero('Man-Spider');

//Buscar Documento//
async function findSuperHeroes() {
  const heroes = await SuperHero.find({planetaOrigen: 'Tierra'});
  console.log('Superheroes encontrados:',heroes);
}

findSuperHeroes();

/* Esto es para que muestre al super heroe actualizado por consola solo, les da un orden para que lo borren antes de mostrar la actualizacion de datos: 
async function main() {
  await insertSuperHero();
  await updateSuperHero('Man-Spider');
  await findSuperHeroes();
  await deleteSuperHero('Man-Spider');
}

main();
*/