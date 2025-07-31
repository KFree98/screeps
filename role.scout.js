// role.scout.js
const roleScout = {
  run(creep) {
    const targetRoom = creep.memory.targetRoom;
    if (!targetRoom) return; // nothing to do

    // If not in target room, travel there
    if (creep.room.name !== targetRoom) {
      creep.moveTo(new RoomPosition(25, 25, targetRoom), {
        reusePath: 30,
        visualizePathStyle: { stroke: '#00ffff' }
      });
      return;
    }

    // Park near controller so vision covers exits well
    const ctrl = creep.room.controller;
    if (ctrl) {
      
        creep.moveTo(ctrl, { reusePath: 20 });
      
    } else {
      creep.moveTo(25, 25, { reusePath: 20 });
    }
  }
};

module.exports = roleScout;
