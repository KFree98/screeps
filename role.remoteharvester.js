const energyHelper = require('helper.energy');
const DROP_ID     = '';

const remoteMiner = {
  run(creep){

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
      console.log(`[${creep.name}] delivered ${moved}, total ${creep.memory.transferred} profit ${(creep.memory.transferred - creep.memory.buildCost)}`);
    }
    creep.memory.prevCarry = now;  
    
    
    // if(creep.ticksToLive < 300){



    //   return;
    // }


    if (creep.memory.harvesting && creep.store.getFreeCapacity() === 0) creep.memory.harvesting = false;
    if (!creep.memory.harvesting && creep.store.getUsedCapacity(RESOURCE_ENERGY) === 0) creep.memory.harvesting = true;

    if (creep.memory.harvesting) {

      if(!creep.memory.target){
        energyHelper.assignLongDistanceMiner(creep);
      }

      const id = creep.memory.target;                   // do not change memory
      const src = id ? Game.getObjectById(id) : null;

      if (src) {
        const r = creep.harvest(src);
        if (r === ERR_NOT_IN_RANGE) creep.moveTo(src, {range: 1, reusePath: 45, visualizePathStyle: {stroke: '#ffaa00'}});
        return;
      }


    }

    // -------- deliver --------
    let target = Game.getObjectById(DROP_ID);
    if (!target) {
      target =
        creep.pos.findClosestByPath(FIND_STRUCTURES, {
          filter: s =>
            (s.structureType === STRUCTURE_SPAWN ||
             s.structureType === STRUCTURE_EXTENSION ||
             s.structureType === STRUCTURE_TOWER) &&
            s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
        }) || creep.room.storage ||
        creep.pos.findClosestByPath(FIND_STRUCTURES, {
          filter: s => s.structureType === STRUCTURE_CONTAINER &&
                       s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
        });
      if (!target) return;
    }
    
    const t = creep.transfer(target, RESOURCE_ENERGY);
    if (t === ERR_NOT_IN_RANGE) creep.moveTo(target, {range: 1, reusePath:25, visualizePathStyle: {stroke: '#ffffff'}});
  }
};

module.exports = remoteMiner;
