const newman = require('newman');

newman.run({
    collection: require('./Booker.postman_collection.json'),
    reporters: ['cli']
}, function (err) {
    if (err) { throw err; }
    console.log('Pruebas de API completadas con éxito!');
});
