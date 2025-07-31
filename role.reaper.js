const roleReaper = {
    /** @param {Creep} creep */
    run: function(creep) {
        const hasFreeCapacity = creep.store.getFreeCapacity(RESOURCE_ENERGY) > 0;
        const hasEnergy = creep.store[RESOURCE_ENERGY] > 0;

        const droppedEnergy = creep.pos.findClosestByPath(FIND_DROPPED_RESOURCES, {
            filter: (d) => d.resourceType === RESOURCE_ENERGY
        });

        const tombstone = creep.pos.findClosestByPath(FIND_TOMBSTONES, {
            filter: (t) => t.store.getUsedCapacity(RESOURCE_ENERGY) > 0
        });

        const targets = creep.room.find(FIND_STRUCTURES, {
            filter: (structure) => (
                (structure.structureType === STRUCTURE_EXTENSION ||
                 structure.structureType === STRUCTURE_SPAWN ||
                 structure.structureType === STRUCTURE_TOWER ||
                 structure.structureType === STRUCTURE_CONTAINER) &&
                structure.store.getFreeCapacity(RESOURCE_ENERGY) > 0
            )
        });
        

        // 1. Collect dropped energy or tombstone energy
        if (hasFreeCapacity && (droppedEnergy || tombstone)) {
            if (droppedEnergy) {
                if (creep.pickup(droppedEnergy) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(droppedEnergy, { visualizePathStyle: { stroke: '#ffaa00' } });
                }
                return;
            }

            if (tombstone) {
                if (creep.withdraw(tombstone, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(tombstone, { visualizePathStyle: { stroke: '#ffaa00' } });
                }
                return;
            }
        }

        // 2. If holding energy, try to deposit it
        if (hasEnergy && targets.length > 0) {
            const depositTarget = creep.pos.findClosestByPath(targets);
            if (depositTarget) {
                if (creep.transfer(depositTarget, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(depositTarget, { visualizePathStyle: { stroke: '#ffffff' } });
                }
                return;
            }
        }

        // 3. No energy to collect, nothing to deposit? Go idle at flag.
        const flag = Game.flags[creep.room.name + '-reaper'];
        if (flag) {
            creep.moveTo(flag, { visualizePathStyle: { stroke: '#00ff00' } });
        }
    }
};

module.exports = roleReaper;
