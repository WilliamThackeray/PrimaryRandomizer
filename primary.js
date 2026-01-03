//  TODO:
//      -- make it an exe file
//      -- add input for input file
//      -- check file type and make sure it's csv
//
//
// * To Run: node primary.js <input_file_name>
// * Output==> randomNames.csv

const _ = require("lodash");
const fs = require("fs");

const allNames = [];

function uniqueIndex(names1, names2, names3) {
  for (let i = 0; i < names1.length; i++) {
    // console.log(names1[i], names2[i], names3[i])
    if (names1[i] === names2[i]) return false;
    if (names1[i] === names3[i]) return false;
    if (names2[i] === names3[i]) return false;

    // Check index before (if not first iteration)
    if (i > 0) {
      if (names1[i] === names1[i - 1]) return false;
      if (names2[i] === names2[i - 1]) return false;
      if (names3[i] === names3[i - 1]) return false;
    }
    // check index before (if after second iteration)
    if (i > 1) {
      if (names1[i] === names1[i - 1]) return false;
      if (names2[i] === names2[i - 1]) return false;
      if (names3[i] === names3[i - 1]) return false;
    }

    // Check index after (if not last iteration)
    if (i < names1.length - 1) {
      if (names1[i] === names1[i + 1]) return false;
      if (names2[i] === names2[i + 1]) return false;
      if (names3[i] === names3[i + 1]) return false;
    }
    // Check index after (if not last iteration)
    if (i < names1.length - 2) {
      if (names1[i] === names1[i + 1]) return false;
      if (names2[i] === names2[i + 1]) return false;
      if (names3[i] === names3[i + 1]) return false;
    }
  }
  return true;
}

function* interweave(arr1, arr2, arr3) {
  for (let i = 0; i < arr1.length; i++) {
    yield `${arr1[i]},`;
    yield `${arr2[i]},`;
    yield `${arr3[i]},\n`;
  }
}

function main() {
  const args = process.argv.slice(2);

  const nameFile = args[0];
  const outFile = args[1];

  try {
    if (fs.accessSync(`./primaryLists/${nameFile}.csv`) == undefined) {
      // read in the names
      const names = fs.readFileSync(`./primaryLists/${nameFile}.csv`, {
        encoding: "utf8",
      });
      // read content of files into an array.
      let temp = "";
      for (let name of names) {
        temp += name;
        if (name === "\n") {
          allNames.push(temp.slice(0, temp.length - 2));
          temp = "";
        }
      }
    }
  } catch (error) {
    console.log(`Can't access file. Check file name and try again.`);
  }

  let prayer = _.shuffle(allNames);
  let scripture = _.shuffle(allNames);
  let talk = _.shuffle(allNames);

  let uniqueArrs = false;
  while (!uniqueArrs) {
    if (uniqueIndex(prayer, scripture, talk)) {
      uniqueArrs = true;
    } else {
      prayer = _.shuffle(prayer);
      scripture = _.shuffle(scripture);
      talk = _.shuffle(talk);
    }
  }

  prayer.unshift("Prayers");
  scripture.unshift("Scriptures");
  talk.unshift("Talks");

  // TODO: take a command line param for an output file name.
  // TODO: default of "ranomdNames.csv"
  fs.writeFileSync(`./randomLists/${outFile}.csv`, ""); // clear file if it exists
  for (let name of interweave(prayer, scripture, talk)) {
    fs.appendFileSync(`./randomLists/${outFile}.csv`, name);
  }
  console.log("Done...");
}
main();
