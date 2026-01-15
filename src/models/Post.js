// Immutable post data captured at creation time.
class Post {
  constructor(id, author, content, timestamp, mentions, hashtags) {
    this.id = id;
    this.author = author;
    this.content = content;
    this.timestamp = timestamp;
    this.mentions = mentions;
    this.hashtags = hashtags;
  }
}

module.exports = Post;
