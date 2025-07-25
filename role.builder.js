var energyHelper = require('helper.energy');

var roleBuilder = {
    /** @param {Creep} creep **/
    run: function(creep) {
        // Building state management
        if (creep.memory.building && creep.store[RESOURCE_ENERGY] == 0) {
            creep.memory.building = false;
        }
        if (!creep.memory.building && creep.store.getFreeCapacity() == 0) {
            creep.memory.building = true;
            creep.say('Building');
        }

        if (creep.memory.building) {
            // Check if it has a job in memory
            if(!creep.memory.job){

                if(Memory.BuildQueue.length > 0){
                    const newJob = Memory.BuildQueue.shift();
                    creep.memory.job = newJob;
                } else {
                    return;
                }
            }

            

            const job = creep.memory.job;
            console.log("Creep: ", creep.name, " Going to job: ", job.id);

            // Repair job
            if(job.job === 'r'){
                console.log("Repair job");
                const structure = Game.getObjectById(job.id);
                let maxHits;
                console.log("hits: ", structure.hits,"hits max: ", structure.hitsMax)

                if(structure.structureType == 'STRUCTURE_WALL'){
                    maxHits = 1000000;
                    console.log("repair was wall..");
                }
                else {
                    maxHits = structure.hitsMax;
                }

                if(structure.hits < maxHits){
                    if (creep.repair(structure) == ERR_NOT_IN_RANGE) {
                        creep.moveTo(structure, { visualizePathStyle: { stroke: '#ffaa00' } });
                    }
                    
                } else {
                    // Repair job is done
                    delete creep.memory.job;
                    console.log("Completed job: ", job.id);
                }

                
            }

            // Build job
            if(job.job === 'b'){
                console.log("Build Job");
                const structure = Game.getObjectById(job.id);

                if(structure.progress < structure.progressTotal){
                    if (creep.build(structure) == ERR_NOT_IN_RANGE) {
                        creep.moveTo(structure, { visualizePathStyle: { stroke: '#ffffff' } });
                    // Build job is done
                    
                    
                    } else {
                        delete creep.memory.job;
                        console.log("Completed job: ", job.id);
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
