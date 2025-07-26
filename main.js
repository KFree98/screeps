
var roleManager = require('roleManager');
var repairHelper = require('helper.repair');

module.exports.loop = function () {

    if (Game.time % 1 === 0) {
        console.log("Role Manager");
        roleManager.run();
    }

    if (Game.time % 10 === 0){
        console.log("Spawning");
        roleManager.spawn();    
    }

    if (Game.time % 10 === 0){
        console.log("Repair Helper");
        repairHelper.run();
    }
    
}
