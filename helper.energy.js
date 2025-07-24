module.exports.loop = function () {
    energyHelper.balance();
    energyHelper.useClosestStoredEnergyFirst(creep);
}

var energyHelper = {

    balance: function() {

        // do every room
        for (const roomName in Game.rooms) {
            const room = Game.rooms[roomName];
            const sources = room.find(FIND_SOURCES);
            
            // Get all creeps
            const creeps = _.filter(Game.creeps, creeps => creeps.memory.role === 'harvester');

            // Evenly assign creeps to sources
            for (let i = 0; i < creeps.length; i++) {
                const source = sources[i % sources.length];
                creeps[i].memory.sourceId = source.id;
            }
        } 
    },

    useClosestStoredEnergyFirst: function(creep) {
    // Only pick up energy if not building
    if (!creep.memory.building && creep.store.getFreeCapacity() > 0) {
        // Look for containers with energy
        const containersWithEnergy = creep.room.find(FIND_STRUCTURES, {
            filter: (structure) =>
                structure.structureType === STRUCTURE_CONTAINER &&
                structure.store[RESOURCE_ENERGY] > 0
        });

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
        const sources = creep.room.find(FIND_SOURCES, {
            filter: (source) => source.energy > 0
        });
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
}

};

module.exports = energyHelper;