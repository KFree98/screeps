var roleTower = {
    run: function(tower) {
        // Attack enemies first
        var closestHostile = tower.pos.findClosestByRange(FIND_HOSTILE_CREEPS);
        if(closestHostile) {
            tower.attack(closestHostile);
            console.log('Tower is attacking hostile creep: ' + closestHostile);
            return;  // Exit the function early after dealing with hostiles
        }

        // Then, heal injured friendly creeps
        var injuredCreeps = tower.room.find(FIND_MY_CREEPS, {
            filter: (creep) => creep.hits < creep.hitsMax * 0.75  // 75% health threshold
        });

        if(injuredCreeps.length > 0) {
            tower.heal(injuredCreeps[0]);
            console.log('Tower is healing creep: ' + injuredCreeps[0].name);
            return;  // Exit the function early after healing creeps
        }

        // Lastly, repair structures
        var damagedStructures = tower.room.find(FIND_STRUCTURES, {
            filter: (structure) => structure.hits < structure.hitsMax &&
                                   structure.structureType != STRUCTURE_WALL &&
                                   structure.structureType != STRUCTURE_RAMPART
        }).sort((a,b) => a.hits - b.hits);  // Sort by hits ascending to repair the most damaged first

        if(damagedStructures.length > 0) {
            tower.repair(damagedStructures[0]);
            console.log('Tower is repairing structure: ' + damagedStructures[0].structureType);
        }
    }
};

module.exports = roleTower;