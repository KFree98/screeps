
var roleManager = require('roleManager');
var energyHelper = require('helper.energy');

module.exports.loop = function () {

    if (Game.time % 1 === 0) {
        console.log("Role Manager");
        roleManager.run();
    }
    
}