
const roleManager = require('roleManager');
const repairHelper = require('helper.repair');
const energyHelper = require('helper.energy');

module.exports.loop = function () {

    roleManager.run('W2N2');
    roleManager.run('W3N4');

    if (Game.time % 5 === 0){
        roleManager.spawn('W2N2'); 
        roleManager.spawn('W3N4'); 
    }

    if (Game.time % 60 === 0){
        repairHelper.run();
    }
    
}
