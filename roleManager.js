var roleHarvester = require('role.harvester');
var roleUpgrader = require('role.upgrader');
var roleBuilder = require('role.builder');
// var roleManager = require('role.manager');
// var roleWar     = require('role.war');
// var roleHeal    = require('role.heal');
// var roleClaimer = require ('role.claimer');
// var roleReaper  = require('role.reaper');

module.exports.loop = function () {
    roleManager.run();

    
}
var roleManager = {
    run: function() {

        for(var name in Game.creeps) {
        var creep = Game.creeps[name];

        if (creep.ticksToLive < 100) {
            creep.say('VALHALLA!!');
        const spawn = Game.spawns['Spawn1'];
            if (spawn.recycleCreep(creep) === ERR_NOT_IN_RANGE) {

                creep.moveTo(spawn);
            }
        }else
        {
        if(creep.memory.role == 'harvester' || creep.memory.role == 'big_harvester') {
            roleHarvester.run(creep);
        }
        if(creep.memory.role == 'upgrader') {
            roleUpgrader.run(creep);
        }
        if(creep.memory.role == 'builder') {
            roleBuilder.run(creep); 
        }
        // if(creep.memory.role == 'war'){
        //     roleWar.run(creep);
        // }
        // if(creep.memory.role == 'heal'){
        //     roleHeal.run(creep);
        // }
        // if(creep.memory.role == 'claimer'){
        //     roleClaimer.run(creep);
        // }
        // if(creep.memory.role == 'reaper'){
        //     roleReaper.run(creep);
        // }
        }



    }

        for(var name in Memory.creeps) {
            if(!Game.creeps[name]) {
                console.log('Farwell brave warrior:', name);
                delete Memory.creeps[name];
            }
        }

        var roles = [
            {name: 'harvester', display: 'harvester', target: 2, priority: 1, body: [WORK, CARRY, MOVE]},
            {name: 'big_harvester', display: 'big harvester',target: 3, priority:2, body: [WORK,WORK,CARRY,CARRY,CARRY,MOVE,MOVE,MOVE,MOVE]},
            {name: 'upgrader',  display: 'upgrader',target: 2, priority: 3, body: [WORK, CARRY, MOVE]},
            {name: 'builder' ,  display: 'builder',target: 3, priority: 4, body: [WORK, CARRY, MOVE]},
            // {name: 'reaper'  ,  target: 1, priority: 3, body: [CARRY, MOVE]},
            // {name: 'war'     ,  target: 0, priority: 4, body: [TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,ATTACK,ATTACK,MOVE,MOVE,MOVE,MOVE]},
            // {name: 'heal'    ,  target: 0, priority: 5, body: [TOUGH, TOUGH, HEAL, MOVE, MOVE, MOVE]},
            // {name: 'claimer' ,  target: 0, priority: 7, body: [CLAIM, MOVE]},
            // {name: 'longrangehvst' , target: 0, priority: 6, body: [WORK,WORK,CARRY,CARRY,CARRY,MOVE,MOVE,MOVE,MOVE,MOVE]},
            // Add more roles as needed
        ];

        roles.sort((a, b) => a.priority - b.priority);

        var spawn = Game.spawns['Spawn1']; // Change 'Spawn1' to your spawn name
        var totalEnergy = spawn.room.energyAvailable;

        for (const role of roles) {

        const creepsInRole = _.filter(Game.creeps, creeps => creeps.memory.role === role.name);

        if (creepsInRole.length < role.target) {
            const cost = _.sum(role.body, p => BODYPART_COST[p]);
            if (totalEnergy >= cost) {
                const newName = `${role.display}${Game.time}`;
                console.log('Spawning new ' + role.name + ': ' + newName);
                spawn.spawnCreep(role.body, newName, { memory: { role: role.name } });
            } else {
                console.log(`Not enough energy for ${role.name}: ${spawn.room.energyAvailable}/${cost}`);
            }
            break; // wait for next tick after attempting a spawn
        }
}

    }
};

module.exports = roleManager;