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
            creep.say('Overtime!');
        }

        if (creep.memory.building) {
            // Prioritize repairing structures that are below 50% health
            const repairTargets = creep.room.find(FIND_STRUCTURES, {
                filter: structure =>
                    structure.hits < structure.hitsMax * 0.5
            });

            if (repairTargets.length > 0) {
                // Repair the one with the lowest hit points
                repairTargets.sort((a, b) => a.hits - b.hits);
                if (creep.repair(repairTargets[0]) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(repairTargets[0], { visualizePathStyle: { stroke: '#ffaa00' } });
                }
            } else {
                // Otherwise, build as usual
                var buildTargets = creep.room.find(FIND_CONSTRUCTION_SITES);
                if (buildTargets.length) {
                    if (creep.build(buildTargets[0]) == ERR_NOT_IN_RANGE) {
                        creep.moveTo(buildTargets[0], { visualizePathStyle: { stroke: '#ffffff' } });
                    }
                }
            }
        } else {
            // Use the helper to get energy (container first, then source)
            energyHelper.useClosestStoredEnergyFirst(creep);
        }
    }
};

module.exports = roleBuilder;
