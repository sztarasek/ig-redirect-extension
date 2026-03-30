const RULE_ID = 1;
const TARGET_URL = "https://www.instagram.com/?variant=following";

const redirectRule = {
  id: RULE_ID,
  priority: 1,
  action: {
    type: "redirect",
    redirect: {
      url: TARGET_URL,
    },
  },
  condition: {
    regexFilter: "^https://www\\.instagram\\.com/(\\?.*)?$",
    resourceTypes: ["main_frame"],
  },
};

async function applyRule(enabled) {
  try {
    if (enabled) {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: [RULE_ID],
        addRules: [redirectRule],
      });
      console.log("Instagram redirect enabled.");
    } else {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: [RULE_ID],
      });
      console.log("Instagram redirect disabled.");
    }
  } catch (error) {
    console.error("Failed to update dynamic rules", error);
  }
}

async function setEnabled(enabled) {
  await chrome.storage.local.set({ enabled });
  await applyRule(enabled);
}

async function init() {
  const data = await chrome.storage.local.get({ enabled: true });
  const enabled = data.enabled;

  await applyRule(enabled);

  chrome.storage.onChanged.addListener(async (changes) => {
    if ("enabled" in changes) {
      await applyRule(changes.enabled.newValue);
    }
  });

  chrome.webNavigation.onCompleted.addListener(
    async (details) => {
      try {
        if (!details.url.startsWith("https://www.instagram.com/")) return;
        if (details.frameId !== 0) return;

        const state = await chrome.storage.local.get({ enabled: true });
        if (!state.enabled) return;

        const target = new URL(details.url);
        if (target.hostname !== "www.instagram.com") return;
        if (!["", "/"].includes(target.pathname)) return;
        if (target.searchParams.get("variant") === "following") return;

        await chrome.tabs.update(details.tabId, { url: TARGET_URL });
      } catch (error) {
        console.error("webNavigation handler error", error);
      }
    },
    { url: [{ hostEquals: "www.instagram.com" }] },
  );
}

init();
