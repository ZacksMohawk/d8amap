global.appType = "d8amap";
global.version = "0.0.1";

const fs = require('fs');
const prompt = require('prompt-sync')({});
const MappingUtils = require('./includes/MappingUtils');
const Logger = require('./includes/Logger');


Logger.log();
Logger.log(fs.readFileSync('AppLogo.txt', 'utf8').replace('[version]', 'd8amap v' + version));
Logger.log();


function showMainMenuChoices(){
	let choices = {
		"Transform" : transform,
		"Create Mapping" : createMapping
	}

	let keys = Object.keys(choices);

	Logger.log("Please choose a function\n");
	for (let index = 0; index < keys.length; index++){
		Logger.log("\t" + (index + 1) + ". " + keys[index].replaceAll(".json", ""));
	}

	Logger.log('');
	let choiceIndex = prompt(keys.length > 1 ? 'Choose (1-' + keys.length + '): ' : 'Choose: ');
	if (choiceIndex == null || choiceIndex == ''){
		process.exit(0);
	}
	choiceIndex = parseInt(choiceIndex.trim());
	if (Number.isNaN(choiceIndex) || choiceIndex < 1 || choiceIndex > keys.length){
		Logger.log("Invalid choice.");
		process.exit(0);
	}
	let nextFunction = choices[keys[choiceIndex - 1]];

	nextFunction();
}

function transform(){
	// choose data file
	let filenames = getFilenames("Data", ".json");
	if (filenames.length == 0){
		Logger.log("No valid files present in folder. Aborting");
		process.exit(0);
	}

	Logger.log("\nFiles in Data directory\n");
	for (let index = 0; index < filenames.length; index++){
		Logger.log("\t" + (index + 1) + ". " + filenames[index]);
	}

	Logger.log('');
	let fileChoiceAIndex = prompt(filenames.length > 1 ? 'Choose your data file (1-' + filenames.length + '): ' : 'Choose: ');
	if (fileChoiceAIndex == null || fileChoiceAIndex == ''){
		process.exit(0);
	}
	fileChoiceAIndex = parseInt(fileChoiceAIndex.trim());
	if (Number.isNaN(fileChoiceAIndex) || fileChoiceAIndex < 1 || fileChoiceAIndex > filenames.length){
		Logger.log("Invalid choice.");
		process.exit(0);
	}
	let fileA = filenames[fileChoiceAIndex - 1];
	let dataA = JSON.parse(fs.readFileSync("Data/" + fileA, 'utf8'));

	// choose map
	filenames = getFilenames("Maps", ".json");
	if (filenames.length == 0){
		Logger.log("No valid files present in folder. Aborting");
		process.exit(0);
	}

	Logger.log("\nFiles in Maps directory\n");
	for (let index = 0; index < filenames.length; index++){
		Logger.log("\t" + (index + 1) + ". " + filenames[index]);
	}

	Logger.log('');
	let mapChoiceIndex = prompt(filenames.length > 1 ? 'Choose your map file (1-' + filenames.length + '): ' : 'Choose: ');
	if (mapChoiceIndex == null || mapChoiceIndex == ''){
		process.exit(0);
	}
	mapChoiceIndex = parseInt(mapChoiceIndex.trim());
	if (Number.isNaN(mapChoiceIndex) || mapChoiceIndex < 1 || mapChoiceIndex > filenames.length){
		Logger.log("Invalid choice.");
		process.exit(0);
	}
	let mapFile = filenames[mapChoiceIndex - 1];
	let map = JSON.parse(fs.readFileSync("Maps/" + mapFile, 'utf8'));

	// choose direction
	Logger.log("\nTranslation directions\n");
	let directionArray = [];
	if (map[FORWARD]){
		directionArray.push(FORWARD);
	}
	if (map[REVERSE]){
		directionArray.push(REVERSE);
	}
	if (directionArray.length == 0){
		Logger.log("No directional mappings found in file. Aborting\n");
		process.exit(0);
	}
	for (let index = 0; index < directionArray.length; index++){
		Logger.log("\t" + (index + 1) + ". " + directionArray[index]);
	}

	Logger.log('');
	let directionChoiceIndex = prompt(directionArray.length > 1 ? 'Choose your translation direction (1-' + directionArray.length + '): ' : 'Choose: ');
	if (directionChoiceIndex == null || directionChoiceIndex == ''){
		process.exit(0);
	}
	directionChoiceIndex = parseInt(directionChoiceIndex.trim());
	if (Number.isNaN(directionChoiceIndex) || directionChoiceIndex < 1 || directionChoiceIndex > directionArray.length){
		Logger.log("Invalid choice.");
		process.exit(0);
	}
	let direction = directionArray[directionChoiceIndex - 1];

	let transformedObject = MappingUtils.transform(dataA, map, direction);

	Logger.log("\nOUTPUT:\n");
	Logger.log(JSON.stringify(transformedObject, null, 4));
	Logger.log();
}

function getFilenames(path, extension){
	let allFilenames = fs.readdirSync(path, { withFileTypes: true });
	return allFilenames.filter(file => file.isFile() && file.name.endsWith(extension)).map(file => file.name);
}

function createMapping(){
	// TODO Implement this
	console.log("Not yet implemented");
}

showMainMenuChoices();