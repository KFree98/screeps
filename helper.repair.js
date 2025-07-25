
const repairHelper ={

    run: function() {
        // Create a global list of repair targets if it doesn't exist yet.
        if(!Memory.BuildQueue){
            console.log("No build queue, creating one");
            Memory.BuildQueue = [];
        }

        // Loop through creeps and make a list of repair targets currently in creep memory
        let currentTargets = [];
        for(let name in Game.creeps) {
            let creep = Game.creeps[name];
            if(creep.memory.role == 'builder' || creep.memory.role == 'big_builder'){
                if(creep.memory.buildTarget){
                    currentTargets.push(creep.memory.buildTarget);
                }
            }
        }

        console.log("Current targets count: ", currentTargets.length);

        // Generate a new list of targets and ignore repair targets currently in a creeps memory so they don't get requeued
            // Get a list of build sites
            const constructionSites = Object.values(Game.constructionSites);
            let rankedConstruction = [];
            
            for(let target of constructionSites){
                
                switch(target.structureType) {
                    case 'STRUCTURE_EXTENSION':
                        rankedConstruction.push({rank: 1, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_STORAGE':
                        rankedConstruction.push({rank: 2, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_CONTAINER':
                        rankedConstruction.push({rank: 3, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_SPAWN':
                        rankedConstruction.push({rank: 4, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_TOWER':
                        rankedConstruction.push({rank: 5, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_RAMPART':
                        rankedConstruction.push({rank: 6, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_ROAD':
                        rankedConstruction.push({rank: 7, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_WALL':
                        rankedConstruction.push({rank: 8, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_FACTORY':
                        rankedConstruction.push({rank: 9, job: 'b', struct: target.structureType, id: target.id})
                        break;
                    default:
                        rankedConstruction.push({rank: 10, job: 'b', struct: target.structureType, id: target.id})
                }

            }

            console.log("Length of ranked construction", rankedConstruction.length);

            let rankedRepairTargets = [];

            for(let room of Object.values(Game.rooms)){
                console.log("Room name: ", room.name);
                let roomsTargets = room.find(FIND_STRUCTURES, {
                    filter: structure =>
                        structure.hits < structure.hitsMax * 0.5
                    });

                for(let target of roomsTargets){
                    switch(target.structureType) {
                    case 'STRUCTURE_EXTENSION':
                        rankedRepairTargets.push({rank: 1, job: 'r', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_STORAGE':
                        rankedRepairTargets.push({rank: 2, job: 'r', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_CONTAINER':
                        rankedRepairTargets.push({rank: 3, job: 'r', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_RAMPART':
                        rankedRepairTargets.push({rank: 4, job: 'r', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_TOWER':
                        rankedRepairTargets.push({rank: 5, job: 'r', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_WALL':
                        rankedRepairTargets.push({rank: 6, job: 'r', struct: target.structureType, id: target.id})
                        break;
                    case 'STRUCTURE_ROAD':
                        rankedRepairTargets.push({rank: 7, job: 'r', struct: target.structureType, id: target.id})
                        break;
                    default:
                        rankedRepairTargets.push({rank: 8, job: 'r', struct: target.structureType, id: target.id})
                    }
                }
                
                
            }

            console.log("Ranked repair list length: ", rankedRepairTargets.length);

            rankedConstruction.sort((a, b) => a.rank - b.rank);
            rankedRepairTargets.sort((a, b) => a.rank - b.rank);
            
            let builderRankedList = [];

            // Max of 10 ranks possible
            for(i=1; i <= 10; i++){
                for(j=0; j < rankedRepairTargets.length; j++){
                    if (rankedRepairTargets[j].rank === i) {
                        builderRankedList.push({job: rankedRepairTargets[j].job, id: rankedRepairTargets[j].id, struct: rankedRepairTargets[j].struct});
                    }
                }

                for(k=0; k < rankedConstruction.length; k++){
                    if (rankedConstruction[k].rank === i) {
                        builderRankedList.push({job: rankedConstruction[k].job, id: rankedConstruction[k].id, struct: rankedConstruction[k].struct});
                    }
                }
            }
            Memory.BuildQueue = builderRankedList;
    }
}

module.exports = repairHelper;