const lastFiveTabs = 5;

async function handleRecentsSelected(){
    let recentTabs = await loadRecentTabs(lastFiveTabs);
    console.log(recentTabs);
    console.log("finished");
    return;
}
async function loadRecentTabs(numberOfTabsToLoad){
    const items = await browser.history.search({
        text: "",
        maxResults: numberOfTabsToLoad,
        startTime: 0
    })
    return items;
}
