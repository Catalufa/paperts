const bridge = require("paperts-feature-bridge");

function getIp(sender, args) {
  sender.sendMessage("fetching IP...");

  bridge.fetch("https://api.ipify.org?format=json").json(
    (data) => {
      try {
        sender.sendMessage(`Your IP address is: ${data.ip}`);
      } catch (e) {}
    },
    () => {
      try {
        sender.sendMessage("Error occurred while fetching IP");
      } catch (e) {}
    },
  );
}

module.exports = { getIp };
