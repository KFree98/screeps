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

            // Repair job
            if(job.job === 'r'){
                const structure = Game.getObjectById(job.id);

                if (!structure) {
                    delete creep.memory.job;
                    return;
                }

                let maxHits;
                console.log("hits: ", structure.hits,"hits max: ", structure.hitsMax)

                if(structure.structureType == 'constructedWall'){
                    maxHits = 100000;
                    console.log("repair was wall..");
                }
                else {
                    maxHits = structure.hitsMax;
                }
                console.log("determine if repair job is done");
                if(structure.hits >= maxHits){
                    // Repair job is done
                    delete creep.memory.job;
                    console.log("Completed job: ", job.id);
                }
                if(structure.hits < maxHits){
                    console.log("Need to repair ");
                    if (creep.repair(structure) == ERR_NOT_IN_RANGE) {
                        console.log("moving towards repair ");
                        creep.moveTo(structure, { visualizePathStyle: { stroke: '#ffaa00' } });
                    }
                    else {
                        console.log("Repairing ");
                        creep.repair(structure);
                    }
                    
                }  
                

                
            }

            // Build job
            if(job.job === 'b'){

                const structure = Game.constructionSites[job.id];

                 if (!structure) {
                    console.log("Build target no longer exists. Removing job.");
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
                        console.log("Completed job: ", job.id);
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
