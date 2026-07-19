from django.db import models


class Post(models.Model):
    title = models.CharField(max_length=500)
    content = models.TextField()
    author = models.CharField(max_length=500)
    createdAt = models.CharField(max_length=50)
    liked = models.BooleanField(default=False)

    class Meta:
        ordering = ["-createdAt"]
        db_table = "posts"

class Like(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name="likes", db_column="postID")
    sessionID = models.CharField(max_length=500)

    class Meta:
        db_table = "likes"
        constraints = [
            models.UniqueConstraint(fields=["post", "sessionID"], name="unique_post_per_session"),
        ]
