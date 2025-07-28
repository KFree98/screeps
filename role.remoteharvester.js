const SOURCE_ID   = '491f0774ad7dec8';
const SOURCE_ROOM = 'W2N1';
const SOURCE_POS  = new RoomPosition(18, 17, 'W2N1');

const DROP_ID     = '523a5e0e09f8bb9';
const DROP_ROOM   = 'W2N2';

const remoteMiner = {
  run(creep){
    // state
    if (creep.memory.harvesting && creep.store.getFreeCapacity() === 0) creep.memory.harvesting = false;
    if (!creep.memory.harvesting && creep.store.getUsedCapacity(RESOURCE_ENERGY) === 0) creep.memory.harvesting = true;

    if (creep.memory.harvesting) {
      if (creep.room.name !== SOURCE_ROOM) {
        if (moveToRoom(creep, SOURCE_ROOM)) return;
      }
      let source = Game.getObjectById(SOURCE_ID);
      if (!source) {
        source = creep.pos.findClosestByPath(FIND_SOURCES_ACTIVE) || creep.pos.findClosestByPath(FIND_SOURCES);
        if (!source) return creep.moveTo(SOURCE_POS, { range: 1, reusePath: 10 });
      }
      const r = creep.harvest(source);
      if (r === ERR_NOT_IN_RANGE) creep.moveTo(source, { range: 1, reusePath: 10, visualizePathStyle: { stroke: '#ffaa00' } });
      else if (r === ERR_INVALID_TARGET) creep.moveTo(SOURCE_POS, { range: 1, reusePath: 10 });
      return;
    }

    // return / drop
    if (creep.room.name !== DROP_ROOM) {
      if (moveToRoom(creep, DROP_ROOM)) return;
    }

    let target = Game.getObjectById(DROP_ID);
    if (!target) {
      target = creep.pos.findClosestByPath(FIND_STRUCTURES, {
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
    if (t === ERR_NOT_IN_RANGE) creep.moveTo(target, { range: 1,  visualizePathStyle: { stroke: '#ffffff' } });
  }
};

module.exports = remoteMiner;



function moveToRoom(creep, roomName) {
  if (creep.room.name === roomName) return false; // already there

  const exitDir = creep.room.findExitTo(roomName);
  if (exitDir < 0) { creep.say('noRoute'); return true; }

  // Best: path to the closest exit tile
  let exitPos = creep.pos.findClosestByPath(exitDir);
  if (!exitPos) {
    // If pathfinder fails (traffic), at least head toward the nearest exit tile by range
    exitPos = creep.pos.findClosestByRange(exitDir);
  }

  if (exitPos) {
    // range 0/1 makes it step onto the border and cross next tick
    creep.moveTo(exitPos, { visualizePathStyle: { stroke: '#88f' } });
  } else {
    creep.say('noExit');
  }
  return true; // we handled movement this tick
}

