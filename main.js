
const roleManager = require('roleManager');
const repairHelper = require('helper.repair');

module.exports.loop = function () {

    roleManager.run();

    if (Game.time % 10 === 0){
        roleManager.spawn();    
    }

    if (Game.time % 60 === 0){
        repairHelper.run();
    }
    
}
