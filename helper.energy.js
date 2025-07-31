const CONSTS = require('consts');

const energyHelper = {

    useClosestStoredEnergyFirst: function(creep) {
    // Only pick up energy if not building
    if (!creep.memory.building && creep.store.getFreeCapacity() > 0) {

        // Look for containers with energy
        const storageWithEnergy = creep.room.find(FIND_STRUCTURES, {
            filter: (structure) =>
                structure.structureType === STRUCTURE_STORAGE &&
                structure.store[RESOURCE_ENERGY] > 0
        });

        // Look for containers with energy
        const containersWithEnergy = creep.room.find(FIND_STRUCTURES, {
            filter: (structure) =>
                structure.structureType === STRUCTURE_CONTAINER &&
                structure.store[RESOURCE_ENERGY] > 0
        });

        //  get all room sources
        const sources = creep.room.find(FIND_SOURCES, {
            filter: (source) => source.energy > 0
        });


        if (storageWithEnergy.length > 0) {
            // Closest container with energy
            const storage = creep.pos.findClosestByPath(storageWithEnergy);
            if (storage) {
                creep.memory.sourceId = storage.id;
                // Try to withdraw energy
                if (creep.withdraw(storage, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(storage, { visualizePathStyle: { stroke: '#ffaa00' } });
                }
                return; // Exit after attempting to withdraw
            }
        }

        if (containersWithEnergy.length > 0) {
            // Closest container with energy
            const container = creep.pos.findClosestByPath(containersWithEnergy);
            if (container) {
                creep.memory.sourceId = container.id;
                // Try to withdraw energy
                if (creep.withdraw(container, RESOURCE_ENERGY) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(container, { visualizePathStyle: { stroke: '#ffaa00' } });
                }
                return; // Exit after attempting to withdraw
            }
        }

        // If no container, fallback to harvest from source
        const source = creep.pos.findClosestByPath(sources);
            if (source) {
                creep.memory.sourceId = source.id;
                if (creep.harvest(source) === ERR_NOT_IN_RANGE) {
                    creep.moveTo(source, { visualizePathStyle: { stroke: '#ffaa00' } });
                }
                return; // Exit after attempting to harvest
            }
        }
        return;
    },
    assignLongDistanceMiner: function(creep){

        // Bootstrap memory if missing
        if(!Memory.RemoteMiner){
            let rooms = CONSTS.REMOTE_HARVEST;
            let RemoteMiner = [];
            for(let room of rooms){
                console.log("Looping through target rooms");
                let roomObject = Game.rooms[room.room];
                console.log(roomObject);
                let roomSources = roomObject.find(FIND_SOURCES);
                console.log(roomSources);
                let perSource = room.target / roomSources.length;
                console.log("per source: ", perSource);
                let sources = [];
                
                for(let source of roomSources){
                    sources.push({ source: source.id, target: perSource, creeps: [] });
                }
                console.log("Sources: ", sources);
                RemoteMiner.push({ room: room.room, sources: sources  });
            }

            Memory.RemoteMiner = RemoteMiner;
        }

        // let RemoteMiner = Object.values(Memory.RemoteMiner);

        // RemoteMiner is an array stored in Memory.RemoteMiner
        for (const target of Memory.RemoteMiner) {
            for (const source of target.sources) {
                // ensure array
                if (!source.creeps) source.creeps = [];
            
                // 1) prune dead names
                source.creeps = source.creeps.filter(name => Game.creeps[name]);
            
                // 2) if we already assigned this creep elsewhere, make sure it isn't duplicated
                //    (we’ll also run a global cleanup below if you prefer)
            }
        }

        // Optional global dedupe (safer if multiple rooms):
        for (const target of Memory.RemoteMiner) {
            for (const source of target.sources) {
                source.creeps = [...new Set(source.creeps)];
            }
        }

        // Now try to assign THIS creep
        for (const target of Memory.RemoteMiner) {
            for (const source of target.sources) {
                // remove this creep from all sources before assigning a new one
                for (const t of Memory.RemoteMiner) {
                    for (const s of t.sources) {
                        if (s.creeps) s.creeps = s.creeps.filter(n => n !== creep.name);
                    }
                }
            
                const assigned = source.creeps.length;
                const want = Math.max(0, Math.floor(source.target || 0));
            
                if (assigned < want) {
                    // set creep target ID
                    creep.memory.target = source.source || null; // keep your fields only
                
                    // record assignment by NAME
                    source.creeps.push(creep.name);
                    console.log(`Assigned ${creep.name} to source ${source.source} in ${target.room}. Now ${source.creeps.length}/${want}.`);
                    return; // assign once
                }
            }
        }

    },
    trackIncome: function(creep){

    },

    // ───────────────── helper ──────────────────────────────


/** @param {string} roomName */
 getSpawn: function (roomName) {

    if (!Memory.roomSpawns) Memory.roomSpawns = {};
    // 1) try cached id
    const cachedId = Memory.roomSpawns[roomName];
    if (cachedId) {
        const spawn = Game.getObjectById(cachedId);
        if (spawn) return spawn;               // still valid
    }

    // 2) fall-back scan & (re)cache
    const spawn = _.find(Game.spawns, s => s.room.name === roomName);
    if (spawn) Memory.roomSpawns[roomName] = spawn.id;
    return spawn;                              // may be undefined if no spawn
}
// ───────────────────────────────────────────────────────

};

module.exports = energyHelper;