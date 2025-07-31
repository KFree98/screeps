const energyHelper = require('helper.energy');
const CONSTS = require('consts');

const roleBuilder = {
    /** @param {Creep} creep **/
    run: function(creep) {
        // Building state management
        if (creep.memory.building && creep.store[RESOURCE_ENERGY] == 0) {
            creep.memory.building = false;
        }
        if (!creep.memory.building && creep.store.getFreeCapacity() == 0) {
            creep.memory.building = true;
        }
        if (creep.memory.building) {
            // Check if it has a job in memory
            if(!creep.memory.job){
                if(Memory.BuildQueue.length > 0){
                    const newJob = Memory.BuildQueue.shift();
                    creep.memory.job = newJob;
                } else {
                    const flag = Game.flags['builder'];
                        if (flag) {
                            creep.moveTo(flag, { visualizePathStyle: { stroke: '#00ff00' } });
                        }
                }
            }
            else {
                const job = creep.memory.job;
            // Repair job
            if(job.job === 'r'){
                const structure = Game.getObjectById(job.id);
                if (!structure) {
                    delete creep.memory.job;
                    return;
                }
                let maxHits;
                switch(structure.structureType){
                    case 'constructedWall': {
                        maxHits = CONSTS.WALL_MAX_HITS;
                        break;
                    }
                    case 'rampart': {
                        maxHits = CONSTS.RAMPART_MAX_HITS;
                        break;
                    }
                    default: {
                        maxHits = structure.hitsMax;
                    }
                }
                
                if(structure.hits >= maxHits){
                    // Repair job is done
                    delete creep.memory.job;
                }
                if(structure.hits < maxHits){
                    if (creep.repair(structure) == ERR_NOT_IN_RANGE) {
                        creep.moveTo(structure, { visualizePathStyle: { stroke: '#523700ff' } });
                    }
                    else {
                        creep.repair(structure);
                    }
                }  
            }
            // Build job
            if(job.job === 'b'){
                const structure = Game.constructionSites[job.id];
                 if (!structure) {
                    delete creep.memory.job;
                    return;
                }
                if(structure.progress < structure.progressTotal){
                    if (creep.build(structure) == ERR_NOT_IN_RANGE) {
                        creep.moveTo(structure, { visualizePathStyle: { stroke: '#ffffff' } });
                    } 
                }
                else {
                    delete creep.memory.job;
                }
            }
            }
            
        } else {
            // Use the helper to get energy (container first, then source)
            energyHelper.useClosestStoredEnergyFirst(creep);
            creep.memory.building = false;
        }
    }
};
module.exports = roleBuilder;
