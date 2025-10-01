This Chrome extension calculates the actual average of your own grades based on data from the web interface. In my case, the averages are calculated manually, unfortunately very rarely, which is why I would like to use this tool to see the real average in the future. If you are in a similar situation, feel free to give it a try!

<img width="1464" height="62" alt="image" src="https://github.com/user-attachments/assets/99d6fc89-ee4f-4533-a31d-54bb43a874cf" />

### How to install?
1. Download the repository folder
2. Open the `manifest.json` and change the:
    ```json
    "matches": ["https://<your_website_here>/*"], 
    ```
    to your own school's grade portal site. Leave the `/*`  at the end as a wildcard. That means, that you don't need to set the exactly site, it is then enough if you just enter the base URL of the grade portal.
3. Open the `calculator.js` file and adjust the config on the top as you like:
   ```js
    const config = {
        tableSelector: "...",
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
   ```
   The tableSelector is the CSS selector query of the table. You can use the "Inspect Element" tool from Chrome on your grade portal, select the table and then right click on it in the DevTools Window > "Copy" > "Copy selector".
   If this is the only table on your portal, you can also just type in "table".

   The x and y coordinates for the different cells can just be counted visually. 
4. Type in the Chrome URL bar `chrome://extensions`
    <img width="1916" height="915" alt="readme_1" src="https://github.com/user-attachments/assets/8b092fa2-2de1-4691-adc4-fb014dea1edf" />
5. Enable the "Developer Mode" on the top right corner
6. Click on "Load unpacked" on the top left side and select the downloaded repository folder

The display should now work successfully. 🥳
   
