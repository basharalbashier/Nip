const http = require("node:http");
const NipEngine = require("./src/NipEngine");

const nip = new NipEngine();
const port = Number(process.env.PORT) || 3000;

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
  });
  res.end(body);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => {
      if (!data) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(data));
      } catch (error) {
        reject(new Error("Invalid JSON body."));
      }
    });
    req.on("error", reject);
  });
}

function mapPost(post) {
  return {
    id: post.id,
    author: post.author,
    content: post.content,
    timestamp: post.timestamp,
    mentions: post.mentions,
    hashtags: post.hashtags,
  };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const { pathname } = url;

  try {
    if (req.method === "POST" && pathname === "/signup/email") {
      const { username, email } = await readJson(req);
      const message = nip.signUpWithEmail(username, email);
      sendJson(res, 200, { ok: true, message });
      return;
    }

    if (req.method === "POST" && pathname === "/signup/sms") {
      const { username, phone } = await readJson(req);
      const message = nip.signUpWithSms(username, phone);
      sendJson(res, 200, { ok: true, message });
      return;
    }

    if (req.method === "POST" && pathname === "/login") {
      const { username } = await readJson(req);
      const message = nip.login(username);
      sendJson(res, 200, { ok: true, message });
      return;
    }

    if (req.method === "POST" && pathname === "/follow") {
      const { follower, followee } = await readJson(req);
      nip.follow(follower, followee);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (req.method === "POST" && pathname === "/post") {
      const { author, content } = await readJson(req);
      const post = nip.post(author, content);
      sendJson(res, 200, { ok: true, post: mapPost(post) });
      return;
    }

    if (req.method === "GET" && pathname.startsWith("/timeline/")) {
      const username = pathname.replace("/timeline/", "");
      const posts = nip.timeline(username).map(mapPost);
      sendJson(res, 200, { ok: true, posts });
      return;
    }

    if (req.method === "GET" && pathname === "/timelines") {
      const users = nip.listUsers();
      for (const username of users) {
        nip.printTimeline(username);
      }
      sendJson(res, 200, { ok: true, users });
      return;
    }

    if (req.method === "GET" && pathname === "/health") {
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 404, { ok: false, error: "Not found." });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error.";
    sendJson(res, 400, { ok: false, error: message });
  }
});

server.listen(port, () => {
  console.log(`Nip API listening on port ${port}`);
});
