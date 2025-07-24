var roleHarvester = {
    /** @param {Creep} creep **/
    run: function(creep) {
        if(creep.store.getFreeCapacity() > 0) {
            // Assign source if not set
            if (!creep.memory.sourceId) {
                const sources = creep.room.find(FIND_SOURCES);
                // Simple hash of the creep's name
                let hash = 0;
                for (let i = 0; i < creep.name.length; i++) {
                    hash += creep.name.charCodeAt(i);
                }
                const index = hash % sources.length;
                creep.memory.sourceId = sources[index].id;
            }

        // Always use the remembered source:
        const source = Game.getObjectById(creep.memory.sourceId);
        if (source) {
            if (creep.harvest(source) == ERR_NOT_IN_RANGE) {
                creep.moveTo(source, {visualizePathStyle: {stroke: '#ffaa00'}});
            }
        } else {
            // Source is gone or invalid, clear memory to pick a new one next time
            delete creep.memory.sourceId;
        }

            if(creep.harvest(source) == ERR_NOT_IN_RANGE) {
                creep.moveTo(source, {visualizePathStyle: {stroke: '#ffaa00'}});
            }
        } else {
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
                    s.structureType === STRUCTURE_CONTAINER &&
                    s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
            });
            
            // Build prioritized list
            const targets = [...spawns, ...extensions, ...containers];
            
            if (targets.length > 0) {
                // Use the first target (highest priority)
                if (creep.transfer(targets[0], RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(targets[0], { visualizePathStyle: { stroke: '#ffaa00' } });
                }
            }
            if(targets.length > 0) {
                if(creep.transfer(targets[0], RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(targets[0], {visualizePathStyle: {stroke: '#ffffff'}});
                }
            }
        }
    }
};
module.exports = roleHarvester;
