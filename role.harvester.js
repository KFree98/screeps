const roleHarvester = {
    /** @param {Creep} creep **/
    run: function(creep) {

        let prev = 0
        if(creep.memory.prevCarry){
          prev = creep.memory.prevCarry; 
        }
                                     // last‑tick value
        const now  = creep.store[RESOURCE_ENERGY];
        if (now < prev) {                                                      // energy went out
          const moved = prev - now;
          creep.memory.transferred = (creep.memory.transferred || 0) + moved;
          // optional debug
        //   console.log(`[${creep.name}] delivered ${moved}, total ${creep.memory.transferred} profit ${(creep.memory.transferred - creep.memory.buildCost)}`);
        }
        creep.memory.prevCarry = now; 

        // Go mine energy if needed
        if(creep.store.getFreeCapacity() > 0) {
            const source = creep.pos.findClosestByPath(FIND_SOURCES, {
                filter: (source) => {
                    return (source.energy > 0)
                }
            });

            if(creep.harvest(source) == ERR_NOT_IN_RANGE) {
                creep.moveTo(source, { visualizePathStyle: {stroke: '#ffaa00'}});
            }
        } 
        else {
            // Prioritize: Spawns -> Extensions -> Containers
            const spawns = creep.room.find(FIND_STRUCTURES, {
                filter: (s) =>
                    s.structureType === STRUCTURE_SPAWN &&
                    s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
            });

            const extensions = creep.room.find(FIND_STRUCTURES, {
                filter: (s) =>
                    s.structureType === STRUCTURE_EXTENSION &&
                    s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
            });

            const containers = creep.room.find(FIND_STRUCTURES, {
                filter: (s) =>
                    (s.structureType === STRUCTURE_CONTAINER ||
                    s.structureType === STRUCTURE_STORAGE)
                 &&
                    s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
            });

            // Build prioritized list
            const noContainerTargets = [...spawns, ...extensions, ...containers];
            const containerTargets = [...containers];

            // If there are container or storage, only deliver to them and let the spawner role handle filling the extensions and spawn with energy
            if(containers.length > 0){
               if (containerTargets.length > 0) {
                // Use the first target (highest priority)
                    if (creep.transfer(containerTargets[0], RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                        creep.moveTo(containerTargets[0], { visualizePathStyle: { stroke: '#ffaa00' } });
                    }
                } 
            }
            else {
                if (noContainerTargets.length > 0) {
                    // Use the first target (highest priority)
                    if (creep.transfer(noContainerTargets[0], RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                        creep.moveTo(noContainerTargets[0], { visualizePathStyle: { stroke: '#ffaa00' } });
                    }
                }
            }
        }
    }
};
module.exports = roleHarvester;
