const Logger = require('./Logger');

global.FORWARD = "forward";
global.REVERSE = "reverse";
global.DIRECTIONS = [FORWARD, REVERSE];

function transform(data, map, direction){
	if (direction == null){
		direction = "forward";
	}
	if (!DIRECTIONS.includes(direction)){
		Logger.log("Invalid direction specified. Aborting");
		process.exit(0);
	}
	let directionalMap = map[direction];
	if (!directionalMap){
		Logger.log("Specified direction missing in map: " + direction + ". Aborting");
		process.exit(0);
	}
	let transformedData = {};

	let dataKeys = Object.keys(data);
	for (let index = 0; index < dataKeys.length; index++){
		let dataKey = dataKeys[index];
		if (directionalMap[dataKey]){
			transformedData[directionalMap[dataKey]] = data[dataKey];
		}
		else if (map.metadata && map.metadata.includeUnmappedFields){
			transformedData[dataKey] = data[dataKey];
		}
	}
	return transformedData;
}

module.exports = {
	transform: transform
}