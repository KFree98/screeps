const CONSTS = require('consts');

/* -------- helpers cached per‑tick, zero memory bloat -------- */
function getHostiles(room) {
  if (room._hostileTick !== Game.time) {
    room._hostileTick = Game.time;
    room._hostiles    = room.find(FIND_HOSTILE_CREEPS);
  }
  return room._hostiles;
}
function getEnemyStructures(room) {
  if (room._enemyStructTick !== Game.time) {
    room._enemyStructTick = Game.time;
    // Ignore neutral roads/containers by filtering owner
    room._enemyStructs = room.find(FIND_HOSTILE_STRUCTURES, {
      filter: s => s.structureType !== STRUCTURE_CONTROLLER   // controller is invulnerable
                 && s.structureType !== STRUCTURE_ROAD        // usually not worth shooting
                 && s.structureType !== STRUCTURE_CONTAINER
    });
  }
  return room._enemyStructs;
}

/**
 * Basic ranged‑skirmisher with limited self‑healing.
 * Body: [TOUGH, TOUGH, RANGED_ATTACK, MOVE, MOVE, HEAL]
 *
 * Memory expected on the creep:
 *   targetRoom – the name of the room the squad should attack / patrol.
 */
const swarmer = {
  /** @param {Creep} creep */
  run(creep) {
    /* Skip heavy logic when we can’t move anyway */
    if (creep.fatigue) return;

    //------------------------------------------------------------
    // 1. Engage hostile creeps first
    //------------------------------------------------------------
    const hostiles = getHostiles(creep.room);
    if (hostiles.length) {
      // a) Self‑heal if badly hurt
      if (creep.hits < creep.hitsMax * 0.6) {
        creep.heal(creep);
        return;
      }

      const target = creep.pos.findClosestByRange(hostiles);
      const inRange = creep.pos.getRangeTo(target) <= 3;
      if (inRange) {
        creep.rangedAttack(target);
      } else {
        creep.moveTo(target, {
          range: 3,
          reusePath: 15,
          maxRooms: 1,
          visualizePathStyle: { stroke: '#f00' }
        });
      }
      return; // stop here – creeps always highest priority
    }

    //------------------------------------------------------------
    // 2. No creeps – knock out hostile structures
    //------------------------------------------------------------
    const enemyStructs = getEnemyStructures(creep.room);
    if (enemyStructs.length) {
      const target = creep.pos.findClosestByRange(enemyStructs);
      const inRange = creep.pos.getRangeTo(target) <= 3;
      if (inRange) {
        creep.rangedAttack(target);
      } else {
        creep.moveTo(target, {
          range: 3,
          reusePath: 20,          // longer cache – structures don’t move
          maxRooms: 1,
          visualizePathStyle: { stroke: '#fa0' }
        });
      }
      return;
    }

    //------------------------------------------------------------
    // 3. Peaceful – travel to assigned target room
    //------------------------------------------------------------
    if (!creep.memory.targetRoom) creep.memory.targetRoom = CONSTS.ATTACK_TARGET;

    if (creep.room.name !== creep.memory.targetRoom) {
      creep.moveTo(new RoomPosition(25, 25, creep.memory.targetRoom), {
        reusePath: 30,
        visualizePathStyle: { stroke: '#0ff' }
      });
    }
    // else: already in target room and nothing to fight – stay idle / patrol
  }
};

module.exports = swarmer;
