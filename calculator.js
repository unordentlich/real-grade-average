const config = {
    tableSelector: "#wrapper > div.divcontent > div.content > table:nth-child(7) > tbody",
    displayCell: {
        x: 7,
        y: 2
    },
    selectorCells: {
        grade: {
            x: 6
        },
        credits: {
            x: 8
        },
        examName: {
            x: 2
        }
    }
}

/** DO NOT TOUCH BELOW WITHOUT KNOWLEDGE **/

if(document.querySelector(config.tableSelector)) {
    let includedModules = [];

    let table = document.querySelector(config.tableSelector);
    let grades = Array.from(table.children).filter((tr) => {
        let children = Array.from(tr.children);

        if(includedModules.includes(children[1].innerText)) return false;

        // ## Specific filter check for my own portal, remove if not neccessary ##
        if(children[2].innerText === '') return false;
        // #######################################################################
        
        includedModules.push(children[config.selectorCells.examName.x - 1].innerText);
        return /^[0-9]+,\d/.test(children[config.selectorCells.grade.x - 1].innerText)
    })
    .map((tr) => {
        let array = Array.from(tr.children);
        return {
            grade: parseFloat(array[config.selectorCells.grade.x - 1].innerText.replace(",", ".")),
            credits: parseInt(array[config.selectorCells.credits.x - 1].innerText)
        }
    });


    let newAverage = (grades.reduce((before, next) => before + next.grade * next.credits, 0) / grades.reduce((before, next) => before + next.credits, 0)).toFixed(2);

    Array.from(Array.from(table.children)[config.displayCell.y - 1].children)[config.displayCell.x - 1].innerText = `Real: ${newAverage.replace(".", ",")}`;
    Array.from(Array.from(table.children)[config.displayCell.y -1].children)[config.displayCell.x - 2].style.color = "red";
}