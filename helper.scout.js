// helper.scout.js
const CONSTS = require('consts');

const scoutHelper = {
  ensureScouts(spawn) {
    // List of rooms to keep scouted
    const rooms = (CONSTS.REMOTE_HARVEST || []).map(r => r.room);

    for (const roomName of rooms) {
      const count = _.sum(Game.creeps, c =>
        c.memory.role === 'scout' && c.memory.targetRoom === roomName
      );

      if (count === 0 && !spawn.spawning) {
        const name = `Scout${Game.time}`;
        // Fast & cheap. Add more MOVE if you want faster/swamp movement.
        const body = [MOVE, MOVE];

        const rc = spawn.spawnCreep(body, name, {
          memory: { role: 'scout', targetRoom: roomName }
        });
        if (rc === OK) return; // spawn one per tick at most
      }
    }
  }
};

module.exports = scoutHelper;
