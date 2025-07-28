const roleSpawner = {
  /** @param {Creep} creep **/
  run(creep) {
    const containers = creep.room.find(FIND_STRUCTURES, {
      filter: s =>
        (s.structureType === STRUCTURE_CONTAINER || s.structureType === STRUCTURE_STORAGE) &&
        s.store.getUsedCapacity(RESOURCE_ENERGY) > 0
    });

    if (creep.store.getFreeCapacity() > 0) {
      // --- GET ENERGY ---
      if (containers.length) {
        const target = creep.pos.findClosestByPath(containers);
        if (target) {
          const res = creep.withdraw(target, RESOURCE_ENERGY);
          if (res === ERR_NOT_IN_RANGE) {
            creep.moveTo(target, { visualizePathStyle: { stroke: '#ffaa00' } });
          } else if (res !== OK) {
            console.log(`[${creep.name}] withdraw failed:`, res, target.id);
          }
        } else {
          // No path found: move toward first as a fallback
          creep.moveTo(containers[0], { visualizePathStyle: { stroke: '#ffaa00' } });
        }
      } else {
        const source = creep.pos.findClosestByPath(FIND_SOURCES, { filter: s => s.energy > 0 });
        if (source) {
          if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
            creep.moveTo(source, { visualizePathStyle: { stroke: '#ffaa00' } });
          }
        }
      }
    } else {
      // --- DEPOSIT ENERGY ---
if (creep.store[RESOURCE_ENERGY] === 0) return; // safety

const spawns = creep.room.find(FIND_STRUCTURES, {
  filter: s =>
    s.structureType === STRUCTURE_SPAWN &&
    s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
});

const extensions = creep.room.find(FIND_STRUCTURES, {
  filter: s =>
    s.structureType === STRUCTURE_EXTENSION &&
    s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
});

// Prioritize spawns, then extensions
let target = null;
if (spawns.length) {
  target = creep.pos.findClosestByPath(spawns) || spawns[0];
} else if (extensions.length) {
  target = creep.pos.findClosestByPath(extensions) || extensions[0];
}

if (target) {
  const res = creep.transfer(target, RESOURCE_ENERGY);
  if (res === ERR_NOT_IN_RANGE) {
    creep.moveTo(target, { visualizePathStyle: { stroke: '#ffaa00' } });
  } else if (res !== OK) {
    console.log(`[${creep.name}] transfer ->`, res, 'to', target.id);
  }
} else {
  const flag = Game.flags['spawner'];
  if (flag) creep.moveTo(flag, { visualizePathStyle: { stroke: '#948301ff' } });
}
    }
  }
};
module.exports = roleSpawner;
