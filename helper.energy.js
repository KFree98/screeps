

const energyHelper = {

    useClosestStoredEnergyFirst: function(creep) {
    // Only pick up energy if not building
    if (!creep.memory.building && creep.store.getFreeCapacity() > 0) {

        // Look for containers with energy
        const storageWithEnergy = creep.room.find(FIND_STRUCTURES, {
            filter: (structure) =>
                structure.structureType === STRUCTURE_STORAGE &&
                structure.store[RESOURCE_ENERGY] > 0
        });

        // Look for containers with energy
        const containersWithEnergy = creep.room.find(FIND_STRUCTURES, {
            filter: (structure) =>
                structure.structureType === STRUCTURE_CONTAINER &&
                structure.store[RESOURCE_ENERGY] > 0
        });

        //  get all room sources
        const sources = creep.room.find(FIND_SOURCES, {
            filter: (source) => source.energy > 0
        });


        if (storageWithEnergy.length > 0) {
            // Closest container with energy
            const storage = creep.pos.findClosestByPath(storageWithEnergy);
            if (storage) {
                creep.memory.sourceId = storage.id;
                // Try to withdraw energy
                if (creep.withdraw(storage, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(storage, { visualizePathStyle: { stroke: '#ffaa00' } });
                }
                return true; // Exit after attempting to withdraw
            }
        }

        if (containersWithEnergy.length > 0) {
            // Closest container with energy
            const container = creep.pos.findClosestByPath(containersWithEnergy);
            if (container) {
                creep.memory.sourceId = container.id;
                // Try to withdraw energy
                if (creep.withdraw(container, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(container, { visualizePathStyle: { stroke: '#ffaa00' } });
                }
                return true; // Exit after attempting to withdraw
            }
        }

        // If no container, fallback to harvest from source
        const source = creep.pos.findClosestByPath(sources);
            if (source) {
                creep.memory.sourceId = source.id;
                if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(source, { visualizePathStyle: { stroke: '#ffaa00' } });
                }
                return true; // Exit after attempting to harvest
            }
        }
        return false;
    },
    assignLongDistanceMiner: function(creep){
        
    }
};

module.exports = energyHelper;