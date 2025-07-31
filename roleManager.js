let roleHarvester = require('role.harvester');
let roleUpgrader = require('role.upgrader');
let roleBuilder = require('role.builder');
let roleTower = require('role.tower');
let roleCannonboy = require('role.cannonboy');
let roleRemoteHarvester = require('role.remoteharvester');
let roleSpawner = require('role.spawner');
let roleSwarmer = require('role.swarmer');
let roleClaimer = require('role.claimer');
let roleReaper  = require('role.reaper');
let energyHelper = require('helper.energy');

const scoutHelper = require('helper.scout');
const roleScout = require('role.scout');

const CONSTS = require('consts');



let roleManager = 
{
  run: function(RoomName) 
  {
        const homeCreeps = Object.values(Game.creeps)
        .filter(creep => creep.memory.homeRoom === RoomName);    

        for(let name in homeCreeps){
            let creep = name;

            if (creep.ticksToLive < 100){
                creep.say('WITNESS ME!!');
                const spawn = energyHelper.getSpawn(RoomName);
                if (spawn.recycleCreep(creep) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(spawn);
                    continue;
                }

                for(let witness in Game.creeps) {

                    if(name != witness){
                        let witness_creep = Game.creeps[witness];
                        // witness_creep.say('WITNESS!!');
                    }
                }
            }else
            {
                const ROLE_HANDLERS = {
                    harvester:        roleHarvester.run,
                    big_harvester:    roleHarvester.run,
                    upgrader:         roleUpgrader.run,
                    big_upgrader:     roleUpgrader.run,
                    builder:          roleBuilder.run,
                    big_builder:      roleBuilder.run,
                    cannon:           roleCannonboy.run,
                    remote_harvest:   roleRemoteHarvester.run,
                    spawner:          roleSpawner.run,
                    scout:            roleScout.run,
                    reaper:           roleReaper.run,
                    swarmer:          roleSwarmer.run,
                    claimer:      roleClaimer.run,
                };

                for (const name in Game.creeps) {
                  const creep = Game.creeps[name];
                  const fn = ROLE_HANDLERS[creep.memory.role];
                  if (fn) this.runSafe(creep.memory.role, fn, creep);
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

    spawn: function(RoomName){

        
        let livingCreeps = 0;

        const homeCreeps = Object.values(Game.creeps)
        .filter(creep => creep.memory.homeRoom === RoomName); 

        for(let name in homeCreeps) {
                if(!Game.creeps[name]) {
                    delete Memory.creeps[name];
                }
                else {
                    livingCreeps++;
                }
        }

        

        // Dynamic targets

        let remoteHarvesterTarget = 0;
        for (let remoteTarget of CONSTS.REMOTE_HARVEST){
            remoteHarvesterTarget += remoteTarget.target
        }
        // console.log("Dynamic remote harvester target: ", remoteHarvesterTarget);

        // console.log("Total Creeps: ", livingCreeps);
            let roles = [
                {name: 'harvester',     display: 'harvester',       target: 1,                      priority: 1,    renews: false,      body: [WORK, CARRY, MOVE]},
                {name: 'spawner',       display: 'Spawner',         target: 2,                      priority: 2,    renews: false,      body: [WORK, CARRY, MOVE]},
                {name: 'reaper'  ,      display: 'reaper',          target: 1,                      priority: 3,    renews: false,      body: [CARRY, CARRY, CARRY, MOVE, MOVE, MOVE]},
                {name: 'big_harvester', display: 'big harvester',   target: 6,                      priority: 6,    renews: false,      body: [WORK,WORK,WORK,CARRY,CARRY,CARRY,MOVE,MOVE]},
                {name: 'upgrader',      display: 'upgrader',        target: 2,                     priority: 4,    renews: false,      body: [WORK,WORK,CARRY,MOVE]},
                {name: 'builder' ,      display: 'builder',         target: 1,                      priority: 5,    renews: false,      body: [WORK, CARRY,CARRY,MOVE,MOVE]},
                {name: 'big_builder',   display: 'big builder',     target: 2,                      priority: 8,    renews: false,      body: [WORK,WORK,WORK,CARRY,CARRY,MOVE,MOVE,MOVE]},
                {name: 'cannon'  ,      display: 'Cannon Boy',      target: 1,                      priority: 7,    renews: false,      body: [TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,CARRY,CARRY,CARRY,CARRY,MOVE,MOVE,MOVE,MOVE,MOVE]},
                {name: 'big_upgrader',  display: 'big upgrader',    target: 4,                      priority: 6,    renews: false,      body: [WORK,WORK,WORK,WORK,CARRY,MOVE,CARRY,MOVE,CARRY,MOVE,CARRY,MOVE]},
                 {name: 'claimer',      display: 'Claimer',         target: 0,                      priority: 10,   renews: false,      body: [TOUGH,TOUGH,TOUGH,CLAIM,MOVE,MOVE,MOVE]},
                {name: 'remote_harvest',display: 'Remote Harvester',target: remoteHarvesterTarget,  priority: 11,   renews: true,       body: [WORK,WORK,CARRY,CARRY,CARRY,CARRY,CARRY,CARRY,CARRY,CARRY,CARRY,CARRY,MOVE,MOVE,MOVE,MOVE,MOVE,MOVE,MOVE,MOVE]},
                {name: 'swarmer',       display: 'Swarmer',         target: 1,                      priority: 12,   renews: false,      body: [TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,RANGED_ATTACK,HEAL,HEAL,MOVE,MOVE,MOVE,MOVE]},
                // {name: 'war'     ,  target: 0, priority: 4, body: [TOUGH,TOUGH,TOUGH,TOUGH,TOUGH,ATTACK,ATTACK,MOVE,MOVE,MOVE,MOVE]},
                // {name: 'heal'    ,  target: 0, priority: 5, body: [TOUGH, TOUGH, HEAL, MOVE, MOVE, MOVE]},
                // {name: 'claimer' ,  target: 0, priority: 7, body: [CLAIM, MOVE]},
                
                // Add more roles as needed
            ];

            roles.sort((a, b) => a.priority - b.priority);

            let spawn = energyHelper.getSpawn(RoomName);
            console.log("Spawner for room: ", RoomName, " - ", spawn);
            let totalEnergy = spawn.room.energyAvailable;

            // Maintain scouts
            scoutHelper.ensureScouts(spawn);

            for (const role of roles) 
                {
                
                const creepsInRole = _.filter(Game.creeps, creeps => creeps.memory.role === role.name && creeps.memory.homeRoom === RoomName);
                const cost = _.sum(role.body, p => BODYPART_COST[p]);
                
                if (creepsInRole.length < role.target) {
                    
                    if (totalEnergy >= cost) {
                        const newName = `${role.display}${Game.time}`;
                        spawn.spawnCreep(role.body, newName, { memory: { homeRoom: RoomName, role: role.name, transferred: 0, buildCost: cost, renewCost: 0, renews: role.renews}});
                    } 
                    break; // wait for next tick after attempting a spawn

                } 

            }
    },
    runSafe: function(label, fn, creep) {
        try {
            if (typeof fn === 'function') fn(creep);
        } catch (e) {
            var roomName = (creep && creep.room && creep.room.name) ? creep.room.name : '??';
            var msg = '[ROLE ERR][' + label + '] ' + creep.name + ' @ ' + roomName + ': ' + (e && e.stack || e);
            console.log(msg);
            
        }
    }

};

module.exports = roleManager;
