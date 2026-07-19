export const GET_FEED = `
  query GetFeed($cursor: String) {
    feed(cursor: $cursor) {
      posts {
        id
        title
        content
        author
        createdAt
        liked
      }
      nextCursor
    }
  }
`;

export const CREATE_POST = `
  mutation CreatePost($title: String!, $content: String!, $author: String!) {
    createPost(title: $title, content: $content, author: $author) {
      id
      title
      content
      author
      createdAt
      liked
    }
  }
`;

export const UPDATE_POST = `
  mutation UpdatePost($postID: ID!, $title: String, $content: String) {
    updatePost(postID: $postID, title: $title, content: $content) {
      id
      title
      content
      author
      createdAt
      liked
    }
  }
`;

export const DELETE_POST = `
  mutation DeletePost($postID: ID!) {
    deletePost(postID: $postID)
  }
`;

export const TOGGLE_LIKE_POST = `
  mutation ToggleLikePost($postID: ID!, $sessionID: String!) {
    toggleLikePost(postID: $postID, sessionID: $sessionID) {
      id
      liked
    }
  }
`;
