// Refresh the persistent rule when Helium updates its Chromium version.
async function updateDiscordHeaders() {
  const userAgent = navigator.userAgent.replace(
    /\([^)]*\)/,
    "(Windows NT 10.0; Win64; x64)"
  );
  const dnr = chrome.declarativeNetRequest;
  await dnr.updateDynamicRules({
    removeRuleIds: [1],
    addRules: [{
      id: 1,
      condition: {
        requestDomains: ["discord.com"],
        urlFilter: "|https://",
        resourceTypes: Object.values(dnr.ResourceType)
      },
      action: {
        type: "modifyHeaders",
        requestHeaders: [
          { header: "User-Agent", operation: "set", value: userAgent },
          { header: "Sec-CH-UA-Platform", operation: "set", value: '"Windows"' }
        ]
      }
    }]
  });
}

chrome.runtime.onInstalled.addListener(updateDiscordHeaders);
chrome.runtime.onStartup.addListener(updateDiscordHeaders);
