// role.turretRefiller.js
module.exports = {
  /** @param {Creep} creep */
  run(creep) {
    // ----- state flip -----
    if (creep.memory.loading && creep.store.getFreeCapacity(RESOURCE_ENERGY) === 0) {
      creep.memory.loading = false; // now deliver
    }
    if (!creep.memory.loading && creep.store[RESOURCE_ENERGY] === 0) {
      creep.memory.loading = true; // need energy
    }

    if (creep.memory.loading) {
      // ----- get energy -----
      const room = creep.room;

      /** choose best energy source */
      const storage = room.storage && room.storage.store[RESOURCE_ENERGY] > 0 ? room.storage : null;
      const terminal = room.terminal && room.terminal.store[RESOURCE_ENERGY] > 0 ? room.terminal : null;

      let src =
        storage ||
        terminal ||
        creep.pos.findClosestByPath(FIND_STRUCTURES, {
          filter: s =>
            (s.structureType === STRUCTURE_CONTAINER || s.structureType === STRUCTURE_LINK) &&
            s.store &&
            s.store[RESOURCE_ENERGY] > 0
        });

      if (!src) {
        // nothing to withdraw, bail
        return;
      }

      const res = creep.withdraw(src, RESOURCE_ENERGY);
      if (res === ERR_NOT_IN_RANGE) {
        creep.moveTo(src, { reusePath: 10, visualizePathStyle: { stroke: '#ffff00' } });
      } else if (res === ERR_INVALID_TARGET) {
        // link without store API: fallback to harvest if you want, else do nothing
      }
      return;
    }

    // ----- deliver to towers -----
    // prefer the most empty tower first
    const towers = creep.room.find(FIND_STRUCTURES, {
      filter: s =>
        s.structureType === STRUCTURE_TOWER &&
        s.store.getFreeCapacity(RESOURCE_ENERGY) > 0
    });

    if (towers.length) {
      towers.sort((a, b) => a.store[RESOURCE_ENERGY] - b.store[RESOURCE_ENERGY]);
      const target = towers[0];

      const res = creep.transfer(target, RESOURCE_ENERGY);
      if (res === ERR_NOT_IN_RANGE) {
        creep.moveTo(target, { reusePath: 5, visualizePathStyle: { stroke: '#00ffff' } });
      } else if (res === ERR_FULL) {
        // pick next next tick
      }
      return;
    }

    // nothing to fill: park near storage to be out of the way
    const park = creep.room.storage || creep.pos.findClosestByPath(FIND_MY_SPAWNS);
    if (park && !creep.pos.inRangeTo(park, 2)) {
      creep.moveTo(park, { reusePath: 20, visualizePathStyle: { stroke: '#555555' } });
    }
  }
};
