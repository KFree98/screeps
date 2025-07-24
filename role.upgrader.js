var roleUpgrader = {

    /** @param {Creep} creep **/
    run: function(creep) {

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

        if(creep.memory.upgrading && creep.store[RESOURCE_ENERGY] == 0) {
            creep.memory.upgrading = false;
            creep.say('🔄 harvest');
        }
        if(!creep.memory.upgrading && creep.store.getFreeCapacity() == 0) {
            creep.memory.upgrading = true;
            creep.say('⚡ upgrade');
        }

        if(creep.memory.upgrading) {
            if(creep.upgradeController(creep.room.controller) == ERR_NOT_IN_RANGE) {
                creep.moveTo(creep.room.controller, {visualizePathStyle: {stroke: '#ffffff'}});
            }
        }
        else {
            
            if(creep.harvest(source) == ERR_NOT_IN_RANGE) {
                creep.moveTo(source, {visualizePathStyle: {stroke: '#ffaa00'}});
            }
        }
    }
};

module.exports = roleUpgrader;