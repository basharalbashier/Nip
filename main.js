const NipEngine = require("./src/NipEngine");

// Scenario entry point (exact sequence required by prompt).
const nip = new NipEngine();

nip.signUpWithEmail("trump", "trump@gmail.com");
nip.signUpWithSms("obama", "+1-111-1111");
nip.signUpWithEmail("hillary", "hillary@hillary-dyndns.net");

nip.follow("obama", "hillary");
nip.follow("obama", "trump");
nip.follow("hillary", "trump");

nip.post("trump", "I like this Nip thing!");
nip.post("obama", "I agree");
nip.post("trump", "I'm a goofy goober");
nip.post("obama", "@trump we're all goofy goobers");

nip.printTimeline("trump");

nip.follow("trump", "obama");

nip.post("obama", "Nip rocks");
nip.post("trump", "@obama that's 1 thing we can agree on");
nip.post("hillary", "#NipNip Hooray");

const usersInOrder = ["trump", "obama", "hillary"];

for (const username of usersInOrder) {
  nip.printTimeline(username);
}
