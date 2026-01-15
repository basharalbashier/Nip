const AuthService = require("./services/AuthService");
const Clock = require("./core/Clock");
const Post = require("./models/Post");
const User = require("./models/User");

// Core in-memory engine: users, follows, posts, and timelines.
class NipEngine {
  constructor() {
    this.auth = new AuthService();
    this.users = new Map();
    this.following = new Map();
    this.posts = [];
    this.clock = new Clock();
    this.nextPostId = 1;
  }

  // Registers a user and simulates OTP delivery via email.
  signUpWithEmail(username, email) {
    return this._signUp(username, { type: "email", value: email });
  }

  // Registers a user and simulates OTP delivery via SMS.
  signUpWithSms(username, phone) {
    return this._signUp(username, { type: "sms", value: phone });
  }

  // Simulates OTP login based on the user's registered contact.
  login(username) {
    this._requireUser(username);

    const contact = this.users.get(username).contact;
    if (contact.type === "email") {
      return this.auth.sendOtpEmail(contact.value);
    }

    return this.auth.sendOtpSms(contact.value);
  }

  // Adds a follow relationship (no self-follow).
  follow(follower, followee) {
    this._requireUser(follower);
    this._requireUser(followee);

    if (follower === followee) {
      throw new Error("A user cannot follow themselves.");
    }

    this.following.get(follower).add(followee);
  }

  // Creates a post, extracts mentions/hashtags, and triggers notifications.
  post(author, content) {
    this._requireUser(author);

    const mentions = this._extractMentions(content);
    const hashtags = this._extractHashtags(content);
    const timestamp = this.clock.next();
    const post = new Post(
      this.nextPostId,
      author,
      content,
      timestamp,
      mentions,
      hashtags
    );

    this.nextPostId += 1;
    this.posts.push(post);
    this._notifyMentions(mentions);

    return post;
  }

  // Builds the timeline per rules: mentions, followed users, or #NipNip.
  timeline(username) {
    this._requireUser(username);

    const followees = this.following.get(username);
    const mentionPosts = [];
    const followOrGlobalPosts = [];

    for (const post of this.posts) {
      const isMention = post.mentions.includes(username);
      const isFollowed = followees.has(post.author);
      const isGlobal = post.hashtags.includes("NipNip");

      if (isMention) {
        mentionPosts.push(post);
      } else if (isFollowed || isGlobal) {
        followOrGlobalPosts.push(post);
      }
    }

    mentionPosts.sort((a, b) => b.timestamp - a.timestamp);
    followOrGlobalPosts.sort((a, b) => b.timestamp - a.timestamp);

    return mentionPosts.concat(followOrGlobalPosts);
  }

  // Prints the user's timeline in reverse chronological order.
  printTimeline(username) {
    const timelinePosts = this.timeline(username);
    console.log(`Timeline for @${username}`);

    for (const post of timelinePosts) {
      console.log(`[t=${post.timestamp}] @${post.author}: ${post.content}`);
    }
  }

  // Returns usernames in insertion order.
  listUsers() {
    return Array.from(this.users.keys());
  }

  // Shared sign-up implementation for email/SMS.
  _signUp(username, contact) {
    this._assertNewUser(username);

    let message;
    if (contact.type === "email") {
      message = this.auth.sendOtpEmail(contact.value);
    } else {
      message = this.auth.sendOtpSms(contact.value);
    }

    const user = new User(username, contact);
    this.users.set(username, user);
    this.following.set(username, new Set());

    return message;
  }

  // Guards against duplicate usernames.
  _assertNewUser(username) {
    if (this.users.has(username)) {
      throw new Error(`User @${username} already exists.`);
    }
  }

  // Ensures a user exists before performing actions.
  _requireUser(username) {
    if (!this.users.has(username)) {
      throw new Error(`User @${username} does not exist.`);
    }
  }

  // Parses @mentions in the content.
  _extractMentions(content) {
    return this._extractTokens(content, /@([A-Za-z0-9_]+)/g);
  }

  // Parses #hashtags in the content.
  _extractHashtags(content) {
    return this._extractTokens(content, /#([A-Za-z0-9_]+)/g);
  }

  // Extracts unique tokens for a given regex.
  _extractTokens(content, regex) {
    const tokens = new Set();
    let match;

    while ((match = regex.exec(content)) !== null) {
      tokens.add(match[1]);
    }

    return Array.from(tokens);
  }

  // Sends push notifications for mentions of existing users.
  _notifyMentions(mentions) {
    for (const mention of mentions) {
      if (this.users.has(mention)) {
        console.log(`Push notification sent to @${mention}`);
      }
    }
  }

}

module.exports = NipEngine;
