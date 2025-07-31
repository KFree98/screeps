/**
 * Role: claimer – walks to a specific room and claims its controller.
 * Body suggestion: [CLAIM, MOVE]  (650 energy)
 *
 * Hard-coded target room – edit this to whatever room you want claimed.
 */
const TARGET_ROOM = 'W3N4';      // ← CHANGE ME

const roleClaimer = {
  /** @param {Creep} creep **/
  run(creep) {

    //----------------------------------------------------------------------
    // 1. Travel to the target room
    //----------------------------------------------------------------------
    if (creep.room.name !== TARGET_ROOM) {
      // Head for the room centre (cheaper than exit-to-exit path-finding)
      creep.moveTo(
        new RoomPosition(25, 25, TARGET_ROOM),
        { reusePath: 50, visualizePathStyle: { stroke: '#ffffff' } }
      );
      return;                         // nothing else to do this tick
    }

    //----------------------------------------------------------------------
    // 2. Claim (or reserve) the controller
    //----------------------------------------------------------------------
    const ctrl = creep.room.controller;
    if (!ctrl) {                      // extremely rare (bugged room)
      creep.say('No ctrl?');
      return;
    }

    const r = creep.claimController(ctrl);
    if (r === ERR_NOT_IN_RANGE) {
      creep.moveTo(ctrl, { range: 1, reusePath: 20 });
    } else if (r === ERR_GCL_NOT_ENOUGH) {
      // Fallback when your global control level isn’t high enough yet
      creep.reserveController(ctrl);
    } else if (r === OK) {
      creep.say('✔ claimed');
    } else {
      creep.say('claim err ' + r);
    }
  }
};

module.exports = roleClaimer;
