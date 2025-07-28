const roleTower = {
    run: function(tower) {
        // Attack enemies first
        const closestHostile = tower.pos.findClosestByRange(FIND_HOSTILE_CREEPS);
        if(closestHostile) {
            tower.attack(closestHostile);
            return;  
        }

        // Then, heal injured friendly creeps
        const injuredCreeps = tower.room.find(FIND_MY_CREEPS, {
            filter: (creep) => creep.hits < creep.hitsMax * 0.75  // 75% health threshold
        });

        if(injuredCreeps.length > 0) {
            tower.heal(injuredCreeps[0]);
            return;
        }

        // Lastly, repair structures
        const damagedStructures = tower.room.find(FIND_STRUCTURES, {
            filter: (structure) => structure.hits < structure.hitsMax &&
                                   structure.structureType != STRUCTURE_WALL &&
                                   structure.structureType != STRUCTURE_RAMPART
        }).sort((a,b) => a.hits - b.hits);  // Sort by hits ascending to repair the most damaged first

        if(damagedStructures.length > 0) {
            tower.repair(damagedStructures[0]);
        }
    }
};

module.exports = roleTower;