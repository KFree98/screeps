let roleHarvester = require('role.harvester');
let roleUpgrader = require('role.upgrader');
let roleBuilder = require('role.builder');
let roleTower = require('role.tower');
let roleCannonboy = require('role.cannonboy');
let roleRemoteHarvester = require('role.remoteharvester');
let roleSpawner = require('role.spawner');
// let roleManager = require('role.manager');
// let roleWar     = require('role.war');
// let roleHeal    = require('role.heal');
// let roleClaimer = require ('role.claimer');
let roleReaper  = require('role.reaper');


let roleManager = 
{
  run: function() 
  {
        
        for(let name in Game.creeps){
            let creep = Game.creeps[name];

            if (creep.ticksToLive < 100){
                creep.say('WITNESS ME!!');
                const spawn = Game.spawns['Spawn1'];
                if (spawn.recycleCreep(creep) === ERR_NOT_IN_RANGE) {

                    creep.moveTo(spawn);
                }

                for(let witness in Game.creeps) {

                    if(name != witness){
                        let witness_creep = Game.creeps[witness];
                        witness_creep.say('WITNESS!!');
                    }
                }

            }else
            {
                if(creep.memory.role == 'harvester' || creep.memory.role == 'big_harvester') {
                    roleHarvester.run(creep);
                }
                if(creep.memory.role == 'upgrader' || creep.memory.role == 'big_upgrader') {
                    roleUpgrader.run(creep);
                }
                if(creep.memory.role == 'builder' || creep.memory.role == 'big_builder') {
                    roleBuilder.run(creep); 
                }
                if(creep.memory.role == 'cannon' ) {
                    roleCannonboy.run(creep); 
                }
                if(creep.memory.role == 'remote_harvest'){
                    roleRemoteHarvester.run(creep);
                }
                if(creep.memory.role == 'spawner'){
                    roleSpawner.run(creep);
                }
                // if(creep.memory.role == 'heal'){
                //     roleHeal.run(creep);
                // }
                // if(creep.memory.role == 'claimer'){
                //     roleClaimer.run(creep);
                // }
                if(creep.memory.role == 'reaper'){
                    roleReaper.run(creep);
                }
            }



        }   
        for(let room of Object.values(Game.rooms)){
            const towers = room.find(FIND_MY_STRUCTURES, { filter: { structureType: STRUCTURE_TOWER } });
            for(let tower of towers) {
                roleTower.run(tower);
            }
        }
        
            
            
  },

    spawn: function(){

        
        let livingCreeps = 0;
        for(let name in Memory.creeps) {
                if(!Game.creeps[name]) {
                    delete Memory.creeps[name];
                }
                else {
                    livingCreeps++;
                }
        }
        console.log("Total Creeps: ", livingCreeps);
            let roles = [
                {name: 'harvester',     display: 'harvester',       target: 1,  priority: 1,    body: [WORK, CARRY, MOVE]},
                {name: 'spawner',       display: 'Spawner',         target: 2,  priority: 2,    body: [WORK, CARRY, MOVE]},
                {name: 'reaper'  ,      display: 'reaper',          target: 1,  priority: 3,    body: [CARRY, CARRY, CARRY, MOVE, MOVE, MOVE]},
                {name: 'big_harvester', display: 'big harvester',   target: 6,  priority: 4,    body: [WORK,WORK,WORK,CARRY,CARRY,CARRY,MOVE,MOVE,MOVE,MOVE]},
                {name: 'upgrader',      display: 'upgrader',        target: 1,  priority: 5,    body: [WORK,WORK,CARRY,MOVE]},
                {name: 'builder' ,      display: 'builder',         target: 1,  priority: 6,    body: [WORK, CARRY,CARRY,MOVE,MOVE]},
                {name: 'big_builder',   display: 'big builder',     target: 2,  priority: 7,    body: [WORK,WORK,WORK,CARRY,CARRY,MOVE,MOVE,MOVE]},
                {name: 'cannon'  ,      display: 'Cannon Boy',      target: 1,  priority: 8,    body: [CARRY,CARRY,CARRY,CARRY,MOVE,MOVE,MOVE,MOVE,MOVE,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH]},
                {name: 'big_upgrader',  display: 'big upgrader',    target: 2,  priority: 9,    body: [WORK,WORK,CARRY,MOVE,CARRY,MOVE,CARRY,MOVE,CARRY,MOVE]},
                {name: 'remote_harvest',display: 'Remote Harvester',target: 2,  priority: 10,   body: [WORK,WORK,CARRY,CARRY,CARRY,CARRY,CARRY,CARRY,MOVE,MOVE,MOVE,MOVE,MOVE,MOVE,MOVE,MOVE]},
                // {name: 'war'     ,  target: 0, priority: 4, body: [TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,ATTACK,ATTACK,MOVE,MOVE,MOVE,MOVE]},
                // {name: 'heal'    ,  target: 0, priority: 5, body: [TOUGH, TOUGH, HEAL, MOVE, MOVE, MOVE]},
                // {name: 'claimer' ,  target: 0, priority: 7, body: [CLAIM, MOVE]},
                
                // Add more roles as needed
            ];

            roles.sort((a, b) => a.priority - b.priority);

            let spawn = Game.spawns['Spawn1']; // Change 'Spawn1' to your spawn name
            let totalEnergy = spawn.room.energyAvailable;

        

            for (const role of roles) 
                {
                
                const creepsInRole = _.filter(Game.creeps, creeps => creeps.memory.role === role.name);
                const cost = _.sum(role.body, p => BODYPART_COST[p]);
                
                if (creepsInRole.length < role.target) {
                    
                    if (totalEnergy >= cost) {
                        const newName = `${role.display}${Game.time}`;
                        spawn.spawnCreep(role.body, newName, { memory: { role: role.name } });
                    } 
                    break; // wait for next tick after attempting a spawn

                } 

            }
    }
};

module.exports = roleManager;
