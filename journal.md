# Journal

February 4, 2026
- Time Spent: 10 minutes
- Commit Hash: 399a54e
- Today, I started building the newsfeed from scratch. I decided that a good starting point would be to create my database. This was easy to implement because there's only two tables I needed to create: posts and likes. I did not encounter any issues with this. Future me speaking, I later changed the way the database is created because I realized that using Django migrations was better to manage the database instead of writing raw SQL. This would also be easier to connect the backend to the server.

February 7, 2026
- Time Spent: 2 hours
- Commit Hash: e8102c9
- I created the CreatePostForm component. Although the code is relatively simple, it took me a while to understand the syntax of tailwind CSS because I wanted to make sure that the UI is intuitive and appealing. I did utilize AI to help me understand how to write CSS code and the different properties available to create a custom style. I didn't really run into any dead ends or bugs, more so just design issues like things not being centered properly. 

February 7, 2026
- Time Spent: 2 hour
- Commit Hash: c7b2cc6
- I refactored the backend to have the same format as the starter code given in lectures because I was having trouble connecting the frontend to the backend. When I started this project, I decided to start with the backend. I originally went to the Strawberry Django website to understand how to integrate it, and I was able to successfully create the schema.py. However, I am not familiar with GraphQl, so I was unsure how to connect the backend to the frontend. I spent a lot of time researching, but I ended up being even more lost. Eventually, I decided to use the starter code from class which I probably should've done from the very beginning and save me a lot of time. 

February 7, 2026
- Time Spent: 1 hour
- Commit Hash: 4145f42
- Originally in my RFC, I said that I would initialize likeCount as an integer. However, when I implemented my code, I ran into bugs that would have the incorrect like count. Sometimes, it would work properly, and othertimes a post would have a likeCount of -1 which does not make sense. I decided that since there is no user authentication, a post can really only be liked once. So, to simplify it, I decided to create a liked column instead which would be initialized as a boolean. This made it a lot easier because I can know if a post is liked by simply looking if the value for the liked column is True or False. This prevents any incorrect numeric values I had before. 

February 8, 2026
- Time Spent: 20 minutes
- Commit Hash: 03cdb2b
- I made the toggle like mutation in the schema.py atomic so that the database would stay consistent even through rapid toggling of the like button. This is because an atomic transaction is all-or-nothing which can avoid race conditions. I decided to handle the rapid like/unlike failure mode by disabling the like button during loading which I explained in my video. There is no commit hash because I never ended up successfully implementing it, but I did spend a while trying to incorporate an optimistic UI approach, so it would only send one request in the end. However, I encountered issues trying to only send one request even with using a debounce. So, I opted for the version I already had. 

February 8, 2026
- Time Spent: 40 minutes
- Commit Hash: 6b9167f
- For my pagination, I encountered an issue. For example, my design originally shows the first 5 posts before you need to click the "load more" button to see an additional 5. If you liked, edited, or deleted a post on the page after loading more than 5, it would reset the page to only show the first 5 posts again. To fix this issue, in my loadFeed function, I made sure to append the additional loaded posts when fetching. 


