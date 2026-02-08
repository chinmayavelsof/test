// Require the file system module
const fs = require('fs');
const path = require('path');

// Define input and output file
const inputFile = path.join(__dirname, 'employees.csv');
const outputFile = path.join(__dirname, 'output.txt');

// Read the file asynchronously
fs.readFile(inputFile, 'utf8', (err,data) => {
    // Return if any error 
    if(err){
        console.error('Error reading file: ', err);
        return;
    }

    // Extracting index of coloumn 'JOB_ID' 
    const lines = data.split('\n');
    const header = lines[0].trim().split(',');
    const jobIdIndex = header.indexOf('JOB_ID');

    // Initialized filter record with headings
    let filteredRecord = [lines[0].trim()];

    // Populated the filter record in the Array
    for(let i=1; i<lines.length; i++){
        const line = lines[i].trim();
        if(!line) continue;

        const coloumn = line.split(',');

        if(coloumn[jobIdIndex] === 'IT_PROG'){
            filteredRecord = [...filteredRecord, line];
        }
    }

    // Write the filtered the data in the file output.txt
    fs.writeFile(outputFile, filteredRecord.join('\n'), (err)=>{
        if(err){
            console.error('Error in writing files', err);
            return;
        }

        console.log('Filtered data written to output.txt');
    })
})